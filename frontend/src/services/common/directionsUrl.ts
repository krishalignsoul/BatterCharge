export function directionsUrl(station: { lat: number; lng: number; placeId?: string }) {
  const params = new URLSearchParams({
    api: "1",
    destination: `${station.lat},${station.lng}`,
    travelmode: "driving",
  });
  if (station.placeId) params.set("destination_place_id", station.placeId);
  return `https://www.google.com/maps/dir/?${params}`;
}
