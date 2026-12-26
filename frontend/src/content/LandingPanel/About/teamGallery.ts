import { ASSETS } from "@/constants/assets";

export const TEAM_MEMBERS = [
  {
    name: "Gaurav Jain",
    role: "Founder & Director",
    image: ASSETS.images.teamMemberOne,
    imagePosition: "center 7%",
  },
  {
    name: "Manav Shah",
    role: "Founder & Director",
    image: ASSETS.images.teamMemberTwo,
    imageSize: "140% auto",
    imagePosition: "40% 29%",
  },
] as const;

export const TEAM_GALLERY_DATA = {
  titleLead: "Meet the people behind",
  titleAccent: "BatterCharge",
  subtitle: "Our designers, engineers and planners work together to make EV charging easy for everyone.",
  caption: "Drag a card to swing it. Tap or click to turn it over.",
} as const;
