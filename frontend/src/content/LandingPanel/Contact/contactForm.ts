import { Building2, Mail, MapPin, Phone, User } from "lucide-react";

const fields = [
  { name: "name", label: "Full name", type: "text", placeholder: "Your full name", icon: User },
  { name: "email", label: "Email address", type: "email", placeholder: "you@example.com", icon: Mail },
  { name: "tel", label: "Phone number", type: "tel", placeholder: "+91 00000 00000", icon: Phone },
];
const partnerFields = [
  { name: "organization", label: "Company name", type: "text", placeholder: "Your company name", icon: Building2 },
  { name: "address-level2", label: "City", type: "text", placeholder: "Your city", icon: MapPin },
];
const partnerTopics = ["Put a charger at my place", "Connect my charging network", "Charge my company’s vehicles", "Something else"];
const topics = [
  "Help with charging",
  "Booking a charger",
  "Payments and refunds",
  "Installing a charger",
  "Charging for my company’s vehicles",
  "Working with BatterCharge",
  "Other",
];

export const CONTACT_FORM_DATA = {
  submit: "Continue to email",
  instructions: "Your email app will open. Check your message there and press send.",
  messageLabel: "Your message",
  phoneHint: "Use only numbers and spaces. You can start with +.",
  contact: {
    fields,
    topics,
    titleLead: "Send a",
    titleAccent: "message",
    note: "Need help right now? Please call us.",
    topicLabel: "What is it about?",
    topicPlaceholder: "Choose a topic",
    placeholder: "How can we help?",
  },
  partnership: {
    fields: [...fields, ...partnerFields],
    topics: partnerTopics,
    titleLead: "Tell us",
    titleAccent: "about you",
    note: "Please fill in every box marked with *.",
    topicLabel: "What would you like to do?",
    topicPlaceholder: "Choose one",
    placeholder: "Tell us about your place, charging network or vehicles.",
  },
} as const;
