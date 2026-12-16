import { NextRequest, NextResponse } from "next/server";
import { CITY_PRESETS, CURATED_STATIONS } from "@/constants/LandingPanel/data/FindNearby";
import { formatCoordinates } from "@/lib/formatters";
import { hasFiniteCoordinates } from "@/lib/validators";
import type { ChargerConnector, ChargingStationItem } from "@/types/common/station.types";

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Number((2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1));
}

function inferConnectors(tags: Record<string, string> | undefined): ChargerConnector[] {
  const out: ChargerConnector[] = [];
  if (tags?.["socket:type2_combo"] || tags?.["socket:ccs"]) out.push("CCS2");
  if (tags?.["socket:type2"]) out.push("Type 2");
  if (tags?.["socket:chademo"]) out.push("CHAdeMO");
  return out.length > 0 ? out : ["CCS2", "Type 2"];
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q")?.trim() || "";
  const rawLat = searchParams.get("lat");
  const rawLng = searchParams.get("lng");

  let centerLat = rawLat ? Number(rawLat) : NaN;
  let centerLng = rawLng ? Number(rawLng) : NaN;

  // Keep the Surat carousel full when a provider returns only a few local pins.
  function stationResults(stations: ChargingStationItem[], lat: number, lng: number) {
    if (query.toLowerCase() !== "surat") return stations;
    const results: ChargingStationItem[] = [];
    for (const station of [...stations, ...CURATED_STATIONS]) {
      const distanceKm = haversineKm(lat, lng, station.lat, station.lng);
      if (distanceKm > 15) continue;
      const duplicate = results.some((other) =>
        other.id === station.id ||
        haversineKm(other.lat, other.lng, station.lat, station.lng) < 0.1
      );
      if (duplicate) continue;
      results.push({ ...station, distanceKm });
    }
    return results.sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0)).slice(0, 10);
  }

  // Resolve city preset first for instant response
  if (!hasFiniteCoordinates(centerLat, centerLng) && query) {
    const matchedPreset = CITY_PRESETS.find((c) =>
      query.toLowerCase() === c.name.toLowerCase()
    );
    if (matchedPreset) {
      centerLat = matchedPreset.lat;
      centerLng = matchedPreset.lng;
    }
  }

  const googleKey =
    process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  // 1) Try official Google Places API when key is configured
  if (googleKey) {
    try {
      const placesUrl = new URL(
        "https://maps.googleapis.com/maps/api/place/textsearch/json"
      );
      placesUrl.searchParams.set(
        "query",
        query ? `EV charging station in ${query}` : "EV charging station"
      );
      if (hasFiniteCoordinates(centerLat, centerLng)) {
        placesUrl.searchParams.set("location", `${centerLat},${centerLng}`);
        placesUrl.searchParams.set("radius", "15000");
      }
      placesUrl.searchParams.set("key", googleKey);

      const res = await fetch(placesUrl.toString(), {
        signal: AbortSignal.timeout(6000),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          status?: string;
          results?: Array<{
            place_id: string;
            name: string;
            formatted_address?: string;
            rating?: number;
            opening_hours?: { open_now?: boolean };
            geometry?: { location?: { lat: number; lng: number } };
          }>;
        };

        if (data.status === "OK" && data.results && data.results.length > 0) {
          const firstLoc = data.results[0].geometry?.location;
          const resolvedLat = Number.isFinite(centerLat)
            ? centerLat
            : (firstLoc?.lat ?? 21.1702);
          const resolvedLng = Number.isFinite(centerLng)
            ? centerLng
            : (firstLoc?.lng ?? 72.8311);

          const stations: ChargingStationItem[] = data.results
            .slice(0, 12)
            .filter((r) => r.geometry?.location)
            .map((r) => {
              const loc = r.geometry!.location!;
              return {
                id: r.place_id,
                placeId: r.place_id,
                name: r.name,
                operator: "Google Maps Verified",
                address: r.formatted_address ?? "EV Fast Charging Hub",
                lat: loc.lat,
                lng: loc.lng,
                connectors: ["CCS2", "Type 2"],
                powerKw: 60,
                status: r.opening_hours?.open_now ? "Available" : "24/7 Open",
                rating: r.rating,
                distanceKm: haversineKm(resolvedLat, resolvedLng, loc.lat, loc.lng),
              };
            });

          return NextResponse.json({
            source: "google-places",
            center: { lat: resolvedLat, lng: resolvedLng },
            stations: stationResults(stations, resolvedLat, resolvedLng),
          });
        }
      }
    } catch {
      // Fall through to Nominatim / Overpass / Curated fallback
    }
  }

  // 2) Geocode free-text query via OpenStreetMap Nominatim if coordinates still missing
  if (!hasFiniteCoordinates(centerLat, centerLng) && query) {
    try {
      const geoUrl = new URL("https://nominatim.openstreetmap.org/search");
      geoUrl.searchParams.set("q", query);
      geoUrl.searchParams.set("format", "json");
      geoUrl.searchParams.set("limit", "1");
      const geoRes = await fetch(geoUrl.toString(), {
        headers: { "User-Agent": "BatterChargeWeb/1.0" },
        signal: AbortSignal.timeout(4500),
      });
      if (geoRes.ok) {
        const geoJson = (await geoRes.json()) as Array<{ lat: string; lon: string }>;
        if (geoJson[0]) {
          centerLat = Number(geoJson[0].lat);
          centerLng = Number(geoJson[0].lon);
        }
      }
    } catch {
      // Ignore geocoding timeout
    }
  }

  // A failed search must not silently return stations from the default city.
  if (query && !hasFiniteCoordinates(centerLat, centerLng)) {
    return NextResponse.json({ error: "Location not found" }, { status: 404 });
  }

  const finalLat = Number.isFinite(centerLat) ? centerLat : CITY_PRESETS[0].lat;
  const finalLng = Number.isFinite(centerLng) ? centerLng : CITY_PRESETS[0].lng;

  // 3) Query live OpenStreetMap Overpass EV charging stations around coordinates
  try {
    const overpassQuery = `[out:json][timeout:6];(node["amenity"="charging_station"](around:15000,${finalLat},${finalLng});way["amenity"="charging_station"](around:15000,${finalLat},${finalLng}););out center 15;`;
    const osmRes = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      body: `data=${encodeURIComponent(overpassQuery)}`,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(5500),
    });

    if (osmRes.ok) {
      const osmJson = (await osmRes.json()) as {
        elements?: Array<{
          id: number;
          lat?: number;
          lon?: number;
          center?: { lat: number; lon: number };
          tags?: Record<string, string>;
        }>;
      };

      const mapped: ChargingStationItem[] = (osmJson.elements ?? [])
        .map((el) => {
          const lat = el.lat ?? el.center?.lat;
          const lng = el.lon ?? el.center?.lon;
          if (lat == null || lng == null) return null;
          const tags = el.tags ?? {};
          const addressParts = [
            tags["addr:street"],
            tags["addr:suburb"] || tags["addr:city"],
            tags["addr:state"],
          ].filter(Boolean);
          return {
            id: `osm-${el.id}`,
            name: tags.name || tags.operator || "Public EV Charging Station",
            operator: tags.operator || tags.network || "Charging Network",
            address:
              addressParts.length > 0
                ? addressParts.join(", ")
                : formatCoordinates(lat, lng),
            lat,
            lng,
            connectors: inferConnectors(tags),
            powerKw: Number(tags["socket:type2_combo:output"]?.replace(/[^\d.]/g, "")) || 60,
            status: tags.opening_hours === "24/7" ? "24/7 Open" : "Available",
            distanceKm: haversineKm(finalLat, finalLng, lat, lng),
          } satisfies ChargingStationItem;
        })
        .filter((s): s is NonNullable<typeof s> => s !== null)
        .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));

      if (mapped.length > 0) {
        return NextResponse.json({
          source: "openstreetmap",
          center: { lat: finalLat, lng: finalLng },
          stations: stationResults(mapped, finalLat, finalLng),
        });
      }
    }
  } catch {
    // Fall back to curated dataset below
  }

  // 4) Curated fallback sorted by distance from resolved center
  const fallback = CURATED_STATIONS.map((s) => ({
    ...s,
    distanceKm: haversineKm(finalLat, finalLng, s.lat, s.lng),
  })).sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));

  return NextResponse.json({
    source: "curated",
    center: { lat: finalLat, lng: finalLng },
    stations: stationResults(fallback, finalLat, finalLng),
  });
}
