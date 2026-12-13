import type { Faq } from '../types';

export const supportFaqs: Faq[] = [
  {
    question: 'How do I request a service visit?',
    answer:
      'Fill in the service request form on this page and send it through WhatsApp or email. Include your location and a short description of the problem so we can plan the visit.',
  },
  {
    question: 'Which areas do you cover?',
    answer:
      'We are based in Thindal, Erode. Share your location in the form and we will confirm whether we can attend.',
  },
  {
    question: 'Do you service products that were not installed by you?',
    answer:
      'Please mention the brand, model and age of the product in your request. We will let you know whether we can help.',
  },
  {
    question: 'Is my request confirmed once I submit the form?',
    answer:
      'The form only prepares a message in WhatsApp or your email app. The request reaches us after you press Send there. We will reply to confirm the details.',
  },
];

/** Shared four-stage journey shown on the home page (covers both solar and water work). */
export const customerJourney = [
  { title: 'Enquiry', text: 'Tell us about your energy or water requirements.' },
  { title: 'Assessment', text: 'We review the property, site conditions and what you need.' },
  { title: 'Installation', text: 'We arrange installation of the system that suits your site.' },
  { title: 'Support', text: 'Service and maintenance help when you need it.' },
];

export const solarProcess = [
  { title: 'Enquiry', text: 'Tell us about your building, location and electricity usage.' },
  { title: 'Site visit', text: 'We check the roof, shading, structure and electrical setup.' },
  { title: 'Proposal', text: 'You receive a recommended system and a clear quotation.' },
  { title: 'Installation', text: 'Mounting, wiring and commissioning by our team.' },
  { title: 'Support', text: 'Handover guidance and service support afterwards.' },
];

export const waterProcess = [
  { title: 'Requirement', text: 'Share your water source, daily usage and type of building.' },
  { title: 'Recommendation', text: 'We suggest suitable equipment and explain the options.' },
  { title: 'Installation', text: 'Fitting, plumbing connections and a working demonstration.' },
  { title: 'Maintenance', text: 'Filter changes, servicing and repairs when you need them.' },
];
