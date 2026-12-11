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
  tag: string;
  title: string;
  description: string;
  youGet: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
