import { ASSETS } from "@/constants/assets";

export const TEAM_MEMBERS = [
  {
    name: "Team Member 1",
    role: "Founder & Director",
    image: ASSETS.images.teamMemberOne,
    imagePosition: "center 7%",
  },
  {
    name: "Team Member 2",
    role: "Founder & Director",
    image: ASSETS.images.teamMemberTwo,
    imageSize: "140% auto",
    imagePosition: "40% 29%",
  },
] as const;

export const TEAM_GALLERY_DATA = {
  titleLead: "Meet the minds behind the",
  titleAccent: "magic",
  subtitle: "Our team of passionate designers, engineers, and strategists are dedicated to building the best products in the world.",
  caption: "Drag a badge to make it swing. Tap or click to flip it.",
} as const;
