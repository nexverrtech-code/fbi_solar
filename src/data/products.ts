import {
  Home,
  Building2,
  Factory,
  ShowerHead,
  GlassWater,
  Droplets,
  Recycle,
  FlaskConical,
} from 'lucide-react';
import type { CategoryId, Product } from '../types';
import { images } from './images';

/**
 * Products and services. Content is intentionally general: no prices,
 * capacities, efficiencies or brand claims are published until confirmed.
 * Set `published: false` to hide an offering everywhere (nav, pages, sitemap).
 */
export const products: Product[] = [
  {
    slug: 'residential',
    category: 'solar',
    name: 'Residential Rooftop Solar',
    shortName: 'Residential Solar',
    summary: 'Rooftop solar systems for independent houses and villas, planned around your roof and power use.',
    intro:
      'A rooftop solar system lets your home use the sunlight that falls on it every day. We help you choose a system that suits your roof, your electricity usage and your budget, then take care of the installation.',
    overview: [
      'Every home is different. Before suggesting a system, we look at your recent electricity bills, the space and direction of your roof, and any shade from trees or nearby buildings.',
      'Based on this, we explain the options available, the panels and inverter we recommend, and how the system will be mounted and wired. You get a clear quotation before any work starts.',
      'After installation, we stay available for service visits, cleaning guidance and any questions about how your system is performing.',
    ],
    benefits: [
      { title: 'Lower dependence on grid power', text: 'Part of your daytime electricity can come from your own roof.' },
      { title: 'Uses unused roof space', text: 'Terrace and sheet roofs can be put to productive use.' },
      { title: 'Low running effort', text: 'Solar panels have no moving parts and need only periodic cleaning and checks.' },
      { title: 'Local support', text: 'Our team is based in Thindal, Erode, so service visits are close at hand.' },
    ],
    applications: ['Independent houses', 'Villas and bungalows', 'Terrace and sheet roofs', 'Homes with high daytime usage'],
    faqs: [
      {
        question: 'How do I know what system size my home needs?',
        answer:
          'We start with your last few electricity bills and a look at your roof. From that we suggest a size that matches your usage and the space available, and explain the reasoning.',
      },
      {
        question: 'Can solar be installed on a sheet roof?',
        answer:
          'In many cases, yes. The mounting method is different from a concrete terrace, so we check the roof structure during the site visit before recommending it.',
      },
      {
        question: 'What maintenance does a rooftop system need?',
        answer:
          'Mainly keeping the panels free of dust and checking connections periodically. We explain the routine at handover and are available for service visits when needed.',
      },
    ],
    related: ['commercial', 'water-heaters', 'ro-purifiers'],
    image: images.residential,
    icon: Home,
    seo: {
      title: 'Rooftop Solar Installation in Erode for Homes',
      description:
        'Residential rooftop solar systems in Erode. Site assessment, system selection, installation and service support from FBI Solar & Water, Thindal.',
    },
    published: true,
  },
  {
    slug: 'commercial',
    category: 'solar',
    name: 'Commercial Solar Systems',
    shortName: 'Commercial Solar',
    summary: 'Solar for shops, offices, schools, hospitals and workshops with daytime power needs.',
    intro:
      'Businesses use most of their electricity during the day, which is when solar panels produce power. We plan commercial systems around your load, roof area and working hours.',
    overview: [
      'Commercial buildings vary widely in roof type, load pattern and available space. We begin with a site visit and a review of your electricity bills and connected load.',
      'We then propose a system layout, explain the equipment and mounting approach, and share a clear quotation. Installation is planned to keep disruption to your work as low as possible.',
      'Once the system is running, we provide service support so it continues to work as expected.',
    ],
    benefits: [
      { title: 'Matches daytime use', text: 'Solar generation lines up with typical business hours.' },
      { title: 'Planned around your site', text: 'Layouts are designed for your roof area and structure.' },
      { title: 'Predictable upkeep', text: 'Routine cleaning and periodic checks keep the system in order.' },
      { title: 'Single point of contact', text: 'One local team for planning, installation and service.' },
    ],
    applications: ['Shops and showrooms', 'Offices', 'Schools and colleges', 'Hospitals and clinics', 'Workshops and small units'],
    faqs: [
      {
        question: 'Will installation disturb our business hours?',
        answer:
          'Most of the work happens on the roof. We discuss timings in advance and plan any electrical changeover for a convenient time.',
      },
      {
        question: 'Do you visit the site before giving a quotation?',
        answer:
          'Yes. A site visit lets us check the roof, shading and electrical setup so the quotation reflects what is actually needed.',
      },
      {
        question: 'Can the system be expanded later?',
        answer:
          'Often it can, depending on roof space and the equipment chosen. Tell us if you expect your load to grow and we will plan for it.',
      },
    ],
    related: ['power-plants', 'residential', 'commercial-ro'],
    image: images.commercial,
    icon: Building2,
    seo: {
      title: 'Commercial Solar Solutions in Erode',
      description:
        'Commercial rooftop solar for shops, offices, schools and workshops in Erode. Site visits, planning, installation and service from FBI Solar & Water.',
    },
    published: true,
  },
  {
    slug: 'power-plants',
    category: 'solar',
    name: 'Solar Power Plants',
    shortName: 'Solar Power Plants',
    summary: 'Larger ground-mounted and industrial solar installations for factories and open land.',
    intro:
      'For industries and landowners with larger power requirements or open space, a solar power plant can generate electricity at a bigger scale. We help you understand what is practical for your site.',
    overview: [
      'Solar power plants need careful planning: land or roof assessment, structure design, equipment selection and electrical integration.',
      'We discuss your requirement, visit the site and explain the approach, equipment and timeline before preparing a proposal.',
      'Our team remains available for service and maintenance support after commissioning.',
    ],
    benefits: [
      { title: 'Uses open land or large roofs', text: 'Turns unused space into a source of electricity.' },
      { title: 'Suited to heavy daytime loads', text: 'Useful for industries that run through the day.' },
      { title: 'Planned step by step', text: 'Clear discussion at each stage, from survey to commissioning.' },
      { title: 'Ongoing support', text: 'Service support from a local Erode-based team.' },
    ],
    applications: ['Textile and processing units', 'Factories and industrial sheds', 'Agricultural land', 'Institutions with large campuses'],
    faqs: [
      {
        question: 'What information do you need to start?',
        answer:
          'Your recent electricity bills, the location and size of the land or roof, and any plans for future expansion. A site visit follows.',
      },
      {
        question: 'Do you handle both roof-mounted and ground-mounted plants?',
        answer:
          'Please share your site details and we will tell you which type suits it and what we can take up.',
      },
      {
        question: 'How long does a project take?',
        answer:
          'It depends on size, site conditions and approvals. We give you a realistic timeline after the site assessment.',
      },
    ],
    related: ['commercial', 'etp', 'stp'],
    image: images.powerPlant,
    icon: Factory,
    seo: {
      title: 'Solar Power Plants in Erode, Tamil Nadu',
      description:
        'Solar power plant planning and installation for industries and open land around Erode, Tamil Nadu. Talk to FBI Solar & Water about your site.',
    },
    published: true,
  },
  {
    slug: 'water-heaters',
    category: 'solar',
    name: 'Solar Water Heaters',
    shortName: 'Solar Water Heaters',
    summary: 'Solar geysers that heat water using sunlight, for homes, hostels and hotels.',
    intro:
      'A solar water heater, often called a solar geyser, uses sunlight to heat water for bathing and daily use. It is one of the simplest ways to start using solar energy at home.',
    overview: [
      'The right solar water heater depends on how many people use hot water, when they use it, and where the unit can be placed on your roof.',
      'We help you choose a suitable capacity, install it with proper plumbing connections and explain how to use it through the year.',
      'We also attend to service needs such as cleaning, leak checks and part replacement.',
    ],
    benefits: [
      { title: 'Heats water with sunlight', text: 'Reduces the use of electric geysers for daily hot water.' },
      { title: 'Simple to use', text: 'Hot water is stored in an insulated tank, ready when you need it.' },
      { title: 'Suits many buildings', text: 'Works for homes, hostels, hotels and hospitals.' },
      { title: 'Service support', text: 'Local help for cleaning, repairs and parts.' },
    ],
    applications: ['Homes and apartments', 'Hostels', 'Hotels and lodges', 'Hospitals'],
    faqs: [
      {
        question: 'What capacity should I choose?',
        answer:
          'It depends mainly on the number of people and how they use hot water. Share these details and we will suggest a suitable capacity.',
      },
      {
        question: 'Will I get hot water on cloudy days?',
        answer:
          'Water heating reduces on cloudy or rainy days. Some models can be fitted with an electric backup; we can explain the options.',
      },
      {
        question: 'Do you service existing solar water heaters?',
        answer: 'Yes, contact us with the details of your unit and the problem, and we will guide you on the next step.',
      },
    ],
    related: ['residential', 'ro-purifiers', 'commercial'],
    image: images.waterHeater,
    icon: ShowerHead,
    seo: {
      title: 'Solar Water Heater & Solar Geyser in Erode',
      description:
        'Solar water heaters and solar geysers for homes, hostels and hotels in Erode. Selection, installation and service by FBI Solar & Water, Thindal.',
    },
    published: true,
  },
  {
    slug: 'ro-purifiers',
    category: 'water',
    name: 'RO Water Purifiers',
    shortName: 'RO Water Purifiers',
    summary: 'Domestic RO purifiers with installation, repair and regular maintenance.',
    intro:
      'An RO water purifier treats water for drinking at home. We help you choose a suitable purifier for your water source, install it properly and keep it maintained.',
    overview: [
      'Water quality varies from place to place, and between borewell, corporation and tanker water. We ask about your water source before suggesting a purifier.',
      'We install the unit, explain how it works, and let you know when filters and membranes usually need attention.',
      'We also repair and service RO purifiers, including filter replacement and general troubleshooting.',
    ],
    benefits: [
      { title: 'Chosen for your water source', text: 'Recommendations based on where your water comes from.' },
      { title: 'Proper installation', text: 'Correct fitting and connections for reliable operation.' },
      { title: 'Repair and maintenance', text: 'Filter changes, servicing and repairs when needed.' },
      { title: 'Close to you', text: 'Local service from Thindal for Erode and nearby areas.' },
    ],
    applications: ['Homes and apartments', 'Small offices', 'Clinics', 'Shops'],
    faqs: [
      {
        question: 'How often should filters be changed?',
        answer:
          'It depends on your water quality and daily usage. We will tell you what to watch for and when a service visit is due.',
      },
      {
        question: 'Do you repair purifiers bought elsewhere?',
        answer: 'Please share the brand, model and problem. We will let you know whether we can help.',
      },
      {
        question: 'Should I test my water before buying?',
        answer:
          'Knowing your water source and its condition helps us suggest the right purifier. We can discuss this during the enquiry.',
      },
    ],
    related: ['commercial-ro', 'water-heaters', 'residential'],
    image: images.roPurifier,
    icon: GlassWater,
    seo: {
      title: 'RO Water Purifier Sales & Service in Erode',
      description:
        'RO water purifier sales, installation, repair and maintenance in Erode. Get help choosing the right purifier from FBI Solar & Water, Thindal.',
    },
    published: true,
  },
  {
    slug: 'commercial-ro',
    category: 'water',
    name: 'Commercial RO Systems',
    shortName: 'Commercial RO Systems',
    summary: 'Larger RO plants for offices, schools, hotels and industries.',
    intro:
      'Commercial RO systems supply treated water at a larger scale for workplaces, institutions and businesses. We help you plan a system based on your water source and daily requirement.',
    overview: [
      'Sizing a commercial RO system starts with understanding how much water you need each day, your raw water source and where the plant will be placed.',
      'We explain the system configuration, the space and electrical points needed, and prepare a clear quotation.',
      'After installation, we provide service and maintenance so the system keeps running smoothly.',
    ],
    benefits: [
      { title: 'Sized for your demand', text: 'Planned around your daily water requirement.' },
      { title: 'Organised installation', text: 'Plumbing and electrical points are planned in advance.' },
      { title: 'Regular servicing', text: 'Periodic maintenance helps the system stay reliable.' },
      { title: 'Local response', text: 'Service support from our Erode team.' },
    ],
    applications: ['Offices and factories', 'Schools and colleges', 'Hotels and restaurants', 'Hospitals', 'Apartments'],
    faqs: [
      {
        question: 'What details do you need for a quotation?',
        answer:
          'Your approximate daily water requirement, the raw water source, and the location available for the plant. We may suggest a site visit.',
      },
      {
        question: 'Do you offer maintenance after installation?',
        answer: 'Yes. We can schedule periodic service visits and attend to breakdowns.',
      },
      {
        question: 'Can an existing plant be serviced?',
        answer: 'Share the details of the plant and the issue, and we will advise on what can be done.',
      },
    ],
    related: ['ro-purifiers', 'stp', 'etp'],
    image: images.commercialRo,
    icon: Droplets,
    seo: {
      title: 'Commercial RO Systems in Erode',
      description:
        'Commercial RO water purification systems for offices, schools, hotels and industries in Erode. Planning, installation and service by FBI Solar & Water.',
    },
    published: true,
  },
  {
    slug: 'stp',
    category: 'water',
    name: 'Sewage Treatment Plant (STP) Equipment',
    shortName: 'STP Equipment',
    summary: 'Equipment for sewage treatment plants in apartments, institutions and commercial buildings.',
    intro:
      'Sewage treatment plants help buildings treat wastewater on site. We supply STP equipment and help you understand what suits your building and its usage.',
    overview: [
      'An STP is planned around the number of occupants, the daily wastewater volume and the space available.',
      'We discuss your requirement, explain the equipment involved and work with you on supply and installation.',
      'Our team can also support upkeep of the equipment we supply.',
    ],
    benefits: [
      { title: 'On-site wastewater treatment', text: 'Treats sewage within your premises.' },
      { title: 'Planned for your building', text: 'Equipment chosen for your occupancy and space.' },
      { title: 'Clear guidance', text: 'Plain explanations of how the equipment works.' },
      { title: 'Support after supply', text: 'Help with servicing of supplied equipment.' },
    ],
    applications: ['Apartments and gated communities', 'Hotels and hospitals', 'Schools and colleges', 'Commercial complexes'],
    faqs: [
      {
        question: 'What information helps you plan STP equipment?',
        answer:
          'The type of building, number of occupants, approximate daily wastewater volume and the space available for the plant.',
      },
      {
        question: 'Do you help with existing STPs?',
        answer: 'Share the details of your plant and the equipment involved, and we will let you know how we can help.',
      },
      {
        question: 'Can you explain regulatory requirements?',
        answer:
          'Requirements depend on your building and local authority. We can share general guidance, but please confirm specific approvals with the relevant authority.',
      },
    ],
    related: ['etp', 'commercial-ro', 'power-plants'],
    image: images.stp,
    icon: Recycle,
    seo: {
      title: 'STP Equipment in Erode – Sewage Treatment',
      description:
        'Sewage treatment plant (STP) equipment for apartments, hotels, hospitals and institutions in Erode and Tamil Nadu. Enquire with FBI Solar & Water.',
    },
    published: true,
  },
  {
    slug: 'etp',
    category: 'water',
    name: 'Effluent Treatment Plant (ETP) Equipment',
    shortName: 'ETP Equipment',
    summary: 'Equipment for treating industrial effluent in processing and manufacturing units.',
    intro:
      'Industries that produce process wastewater need effluent treatment. We supply ETP equipment and help you plan for your process, volume and site.',
    overview: [
      'Every industry has different effluent characteristics. Planning starts with understanding your process, the volume of effluent and your existing setup.',
      'We explain the equipment options, discuss supply and installation, and share a clear proposal.',
      'Support is available for the equipment we supply after installation.',
    ],
    benefits: [
      { title: 'Planned for your process', text: 'Equipment matched to your effluent and volume.' },
      { title: 'Practical guidance', text: 'Straightforward discussion of options and layout.' },
      { title: 'Supply and installation', text: 'Coordinated delivery and installation of equipment.' },
      { title: 'Local support', text: 'An Erode-based team that is easy to reach.' },
    ],
    applications: ['Textile processing and dyeing units', 'Food processing units', 'Manufacturing industries', 'Industrial estates'],
    faqs: [
      {
        question: 'What details are needed to plan ETP equipment?',
        answer:
          'The type of industry and process, approximate daily effluent volume, any existing treatment setup, and the space available.',
      },
      {
        question: 'Do you work with industries outside Erode?',
        answer: 'Share your location and requirement and we will let you know whether we can take it up.',
      },
      {
        question: 'Can you help upgrade existing equipment?',
        answer: 'Tell us about your current plant and what you want to improve, and we will discuss the options.',
      },
    ],
    related: ['stp', 'commercial-ro', 'power-plants'],
    image: images.etp,
    icon: FlaskConical,
    seo: {
      title: 'ETP Equipment in Tamil Nadu',
      description:
        'Effluent treatment plant (ETP) equipment for textile, processing and manufacturing units in Erode and Tamil Nadu. Enquire with FBI Solar & Water.',
    },
    published: true,
  },
];

export const publishedProducts = products.filter((p) => p.published);

export const productsByCategory = (category: CategoryId) =>
  publishedProducts.filter((p) => p.category === category);

export const getProduct = (category: string, slug: string) =>
  publishedProducts.find((p) => p.category === category && p.slug === slug);

export const productPath = (p: Pick<Product, 'category' | 'slug'>) => `/${p.category}/${p.slug}`;

/** A short FAQ set for a category page: the first question from each of its products. */
export const categoryFaqs = (category: CategoryId) =>
  productsByCategory(category)
    .map((p) => p.faqs[0])
    .filter(Boolean);

/** Options for the "Interested product or service" field. */
export const enquiryOptions: string[] = [
  ...publishedProducts.map((p) => p.shortName),
  'Solar Service & Maintenance',
  'RO Purifier Repair & Service',
  'Other / Not sure yet',
];

export const categoryMeta = {
  solar: {
    label: 'Solar Energy',
    path: '/solar',
    title: 'Solar Solutions',
  },
  water: {
    label: 'Water Solutions',
    path: '/water',
    title: 'Water Solutions',
  },
} as const;
