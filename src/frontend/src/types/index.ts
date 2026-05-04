export interface Service {
  id: string;
  title: string;
  slug: string;
  category: "patent" | "trademark" | "defense";
  count: string;
  countLabel: string;
  description: string;
  fullDescription: string;
  benefits: string[];
  process: string[];
  icon: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  image: string;
  linkedin?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  quote: string;
  rating: number;
}

export interface AwardItem {
  id: string;
  title: string;
  year: string;
  organization: string;
  description: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}
