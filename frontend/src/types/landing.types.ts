export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface FeatureStep {
  step: string;
  title: string;
  description: string;
}

export interface AppFeatureChip {
  label: string;
  icon:
    | "zap"
    | "calendar"
    | "route"
    | "activity"
    | "wallet"
    | "history"
    | "tag"
    | "headphones";
}

export interface ReviewItem {
  quote: string;
  name: string;
  initials: string;
  vehicleAndCity: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
