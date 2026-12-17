import { Building2, Mail, MapPin, Phone, User } from "lucide-react";

const fields = [
  { name: "name", label: "Full name", type: "text", placeholder: "Your full name", icon: User },
  { name: "email", label: "Email address", type: "email", placeholder: "you@example.com", icon: Mail },
  { name: "tel", label: "Phone number", type: "tel", placeholder: "+91 00000 00000", icon: Phone },
];
const partnerFields = [
  { name: "organization", label: "Company or organisation", type: "text", placeholder: "Your business name", icon: Building2 },
  { name: "address-level2", label: "City", type: "text", placeholder: "Your city", icon: MapPin },
];
const partnerTopics = ["Hosting a charger", "Connecting a charging network", "Fleet charging", "Other partnership"];
const topics = [
  "Charging session",
  "Booking a charger",
  "Payments and refunds",
  "Charger installation",
  "Fleet and business enquiries",
  "Partnership",
  "Other",
];

export const CONTACT_FORM_DATA = {
  submit: "Continue to email",
  instructions: "Review and send your message in your email app.",
  messageLabel: "Your message",
  phoneHint: "Use digits, spaces and an optional leading +",
  contact: {
    fields,
    topics,
    titleLead: "Send a",
    titleAccent: "message",
    note: "For urgent charging issues, please call us directly.",
    topicLabel: "Interested in",
    topicPlaceholder: "Select a topic",
    placeholder: "How can we help?",
  },
  partnership: {
    fields: [...fields, ...partnerFields],
    topics: partnerTopics,
    titleLead: "Partnership",
    titleAccent: "enquiry",
    note: "Fields marked with * are required.",
    topicLabel: "Partnership type",
    topicPlaceholder: "Choose a partnership type",
    placeholder: "Tell us about your site, charging network or fleet.",
  },
} as const;
