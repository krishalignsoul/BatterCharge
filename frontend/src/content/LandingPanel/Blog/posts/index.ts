import type { BlogPost } from "@/lib/blog.types";
import { FIRST_PUBLIC_CHARGE_POST } from "./firstPublicCharge";
import { CONNECTOR_TYPES_POST } from "./connectorTypes";
import { PAYING_FOR_CHARGING_POST } from "./payingForCharging";
import { CHARGER_FOR_YOUR_SITE_POST } from "./chargerForYourSite";
import { HOME_OR_PUBLIC_POST } from "./homeOrPublic";
import { ROAD_TRIP_STOPS_POST } from "./roadTripStops";
import { OPENING_A_STATION_POST } from "./openingAStation";

// Newest first. The first article is featured at the top of the blog.
export const BLOG_POSTS: BlogPost[] = [
  FIRST_PUBLIC_CHARGE_POST,
  CONNECTOR_TYPES_POST,
  PAYING_FOR_CHARGING_POST,
  CHARGER_FOR_YOUR_SITE_POST,
  HOME_OR_PUBLIC_POST,
  ROAD_TRIP_STOPS_POST,
  OPENING_A_STATION_POST,
];
