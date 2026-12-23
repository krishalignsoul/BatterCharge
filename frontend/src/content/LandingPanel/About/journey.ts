import { CalendarCheck, Lightbulb, MapPin, Route, Users } from "lucide-react";

export const JOURNEY_DATA = {
  titleLead: "Our",
  titleAccent: "journey",
  subtitle: "How a question about finding a charger grew into BatterCharge.",
  milestones: [
    {
      icon: Lightbulb,
      title: "Our start in 2024",
      description: "We started BatterCharge to answer a question EV drivers ask before setting out. Will the right charger be available when I get there?",
    },
    {
      icon: Users,
      title: "Our team grew",
      description: "Our designers and developers worked together to bring station search, trip planning and booking into one app.",
    },
    {
      icon: MapPin,
      title: "One map for drivers",
      description: "We brought stations from different networks onto one map so drivers could compare nearby options without switching apps.",
    },
    {
      icon: CalendarCheck,
      title: "A spot reserved",
      description: "We introduced slot booking so drivers could choose a connector and reserve a time before leaving home.",
    },
    {
      icon: Route,
      title: "BatterCharge today",
      description: "Today, we work with charging networks and station hosts to help drivers find a place to plug in, from the daily commute to a weekend away.",
    },
  ],
} as const;
