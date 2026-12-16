import { redirect } from "next/navigation";
import { LANDING_ROUTES } from "@/constants/LandingPanel";

export default function LandingPanelIndexPage() {
  redirect(LANDING_ROUTES.HOME);
}
