export interface NavItem {
  label: string;
  href: string;
}

export interface CTA {
  label: string;
  href: string;
}

export interface BaseSection {
  id: string;
  type: string;
  headline: string;
  subheadline: string;
  primaryCta?: CTA;
  secondaryCta?: CTA;
  content?: Record<string, unknown>;
}

export interface SitePage {
  path: string;
  name: string;
  sections: BaseSection[];
}

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  quote: string;
  project?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  credentials?: string[];
}
