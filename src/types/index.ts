import type { LucideIcon } from 'lucide-react';

export type CategoryId = 'solar' | 'water';

export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Optional responsive sources, e.g. "/images/solar/x-640.webp 640w, /images/solar/x-1280.webp 1280w" */
  srcSet?: string;
  /** True when the image is an illustration / stock image and NOT a company project photo. */
  illustrative?: boolean;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Product {
  slug: string;
  category: CategoryId;
  name: string;
  /** Short name used in compact menus. */
  shortName: string;
  /** One-line summary for cards and menus. */
  summary: string;
  /** Lead paragraph under the H1. */
  intro: string;
  overview: string[];
  benefits: { title: string; text: string }[];
  applications: string[];
  faqs: Faq[];
  related: string[];
  image: SiteImage;
  icon: LucideIcon;
  seo: { title: string; description: string };
  /** Set to false to hide an offering until it is confirmed. */
  published: boolean;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  category: CategoryId;
  solutionType: string;
  /** Short factual summary of the work carried out. */
  details: string;
  /** Installed capacity, only when verified (e.g. "5 kW"). */
  capacity?: string;
  /** What the customer needed. */
  requirement?: string;
  /** The system or equipment selected. */
  solution?: string;
  /** Work completed on site. */
  workDone?: string;
  completed?: string;
  /** Must be a genuine photo of this project. */
  image: SiteImage;
}

export interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string; description?: string }[];
}

export type CustomerType = 'Residential' | 'Commercial' | 'Industrial' | 'Other';
