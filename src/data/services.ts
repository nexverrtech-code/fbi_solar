import { Wrench, SunMedium, GlassWater, Settings2, Droplet, MessageSquareText } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface ServiceCategory {
  id: string;
  title: string;
  text: string;
  icon: LucideIcon;
  category: 'solar' | 'water' | 'general';
}

/**
 * Service categories shown on the Service & Support page and offered in the
 * service request form. Remove any item the business does not currently offer.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'solar-installation',
    title: 'Solar installation support',
    text: 'Help with new rooftop solar and solar water heater installations, from site visit to handover.',
    icon: SunMedium,
    category: 'solar',
  },
  {
    id: 'solar-maintenance',
    title: 'Solar maintenance',
    text: 'Periodic checks, cleaning guidance and attention to issues with solar systems and water heaters.',
    icon: Settings2,
    category: 'solar',
  },
  {
    id: 'ro-installation',
    title: 'RO purifier installation',
    text: 'Fitting and setting up domestic and commercial RO purifiers, with a simple walkthrough on use.',
    icon: GlassWater,
    category: 'water',
  },
  {
    id: 'ro-repair',
    title: 'RO purifier repair',
    text: 'Diagnosis and repair when your purifier stops working, leaks or the water flow drops.',
    icon: Wrench,
    category: 'water',
  },
  {
    id: 'water-maintenance',
    title: 'Water purifier maintenance',
    text: 'Filter and membrane replacement and routine servicing to keep your purifier in good condition.',
    icon: Droplet,
    category: 'water',
  },
  {
    id: 'general',
    title: 'General technical enquiries',
    text: 'Not sure what you need? Describe the problem or requirement and we will guide you.',
    icon: MessageSquareText,
    category: 'general',
  },
];

export const serviceOptions = serviceCategories.map((s) => s.title.charAt(0).toUpperCase() + s.title.slice(1));
