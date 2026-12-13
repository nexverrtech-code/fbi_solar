/** Verified business details. Edit here only — every page reads from this file. */
export const company = {
  legalName: 'FBI SOLAR AND WATER RENEWABLE ENERGY SOLUTIONS',
  name: 'FBI Solar and Water Renewable Energy Solutions',
  shortName: 'FBI Solar & Water',
  contactPerson: 'Muthusevugaperumal P',
  foundingYear: 2014,
  email: 'fbisolarandwater@gmail.com',
  address: {
    line1: 'No. 82 B, Behind Thindal Murugan Temple',
    line2: 'Lakshmi Nagar, Therkupallam Road',
    locality: 'Thindal',
    city: 'Erode',
    postalCode: '638012',
    region: 'Tamil Nadu',
    regionCode: 'TN',
    country: 'India',
    countryCode: 'IN',
  },
  mapsUrl: 'https://share.google/rxNkwXDryGcE8UydP',
  /** Used only for the lazy, key-free map embed. */
  mapsEmbedQuery: 'Thindal Murugan Temple, Lakshmi Nagar, Thindal, Erode 638012',
  industry: 'Renewable Energy and Water Treatment Solutions',
  shortIntro:
    'Solar energy and water treatment solutions for homes, businesses and industries in Erode and nearby areas, with installation and service support since 2014.',
} as const;

export const fullAddress = [
  company.address.line1,
  company.address.line2,
  `${company.address.locality}, ${company.address.city} – ${company.address.postalCode}`,
  `${company.address.region}, ${company.address.country}`,
];

export const yearsSince = (now = new Date()) => now.getFullYear() - company.foundingYear;
