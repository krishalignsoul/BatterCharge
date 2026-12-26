import { CalendarCheck, Lightbulb, MapPin, Route, Users } from "lucide-react";

export const JOURNEY_DATA = {
  titleLead: "Our",
  titleAccent: "journey",
  subtitle: "How one simple question became BatterCharge.",
  milestones: [
    {
      icon: Lightbulb,
      title: "We started in 2024",
      description: "EV drivers ask one question before every trip: will the right charger be available when I get there? We started BatterCharge to answer it.",
    },
    {
      icon: Users,
      title: "Our team grew",
      description: "Our designers and developers worked together to put station search, trip planning and booking in one app.",
    },
    {
      icon: MapPin,
      title: "One map for drivers",
      description: "We put stations from different networks on one map. Now drivers can compare them without opening many apps.",
    },
    {
      icon: CalendarCheck,
      title: "Booking a slot",
      description: "We added slot booking, so drivers can choose a charger and book a time before they leave home.",
    },
    {
      icon: Route,
      title: "BatterCharge today",
      description: "Today, we work with charging networks and station owners. Together we help drivers find a place to charge, on daily trips and on holidays.",
    },
  ],
} as const;
