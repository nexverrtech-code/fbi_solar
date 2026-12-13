import type { NavItem } from '../types';
import { productsByCategory, productPath } from './products';
import { projectsPublished } from './projects';

const children = (category: 'solar' | 'water') =>
  productsByCategory(category).map((p) => ({ label: p.shortName, to: productPath(p), description: p.summary }));

export const mainNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Solar Solutions', to: '/solar', children: children('solar') },
  { label: 'Water Solutions', to: '/water', children: children('water') },
  ...(projectsPublished ? [{ label: 'Projects', to: '/projects' }] : []),
  { label: 'Service & Support', to: '/support' },
  { label: 'Contact Us', to: '/contact' },
];

export const footerQuickLinks = [
  { label: 'About Us', to: '/about' },
  ...(projectsPublished ? [{ label: 'Projects', to: '/projects' }] : []),
  { label: 'Service & Support', to: '/support' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Get a Quote', to: '/contact#enquiry' },
];

export const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
];
