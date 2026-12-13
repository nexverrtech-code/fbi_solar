import { Link } from 'react-router-dom';
import { LegalPage } from './LegalPage';
import { company } from '../data/company';
import { getSeo } from '../data/seo';

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      crumbs={getSeo('/terms').breadcrumbs}
      intro="These terms apply to your use of this website. Please read them along with our Privacy Policy."
    >
      <h2>About this website</h2>
      <p>
        This website is operated by {company.name} to give general information about our solar energy and water treatment
        products and services, and to make it easy to send us an enquiry.
      </p>

      <h2>Information on this website</h2>
      <p>
        We try to keep the information on this website accurate and up to date. It is general in nature and is not a
        quotation, offer or technical recommendation for your specific site. Suitability, specifications, pricing, timelines
        and any warranty terms are confirmed only in a written quotation or agreement from us.
      </p>
      <p>
        Images marked as illustrative are for explanation only and do not show our completed projects or the exact products
        you will receive.
      </p>

      <h2>Enquiries</h2>
      <p>
        Sending an enquiry through WhatsApp or email does not create a contract. We will respond to discuss your requirement.
        Any work is carried out only after both parties agree on the scope and terms.
      </p>

      <h2>Use of the website</h2>
      <ul>
        <li>Please use this website lawfully and do not try to disrupt it or access it in unauthorised ways.</li>
        <li>Do not send false, misleading or offensive information through the enquiry forms.</li>
      </ul>

      <h2>Content and trademarks</h2>
      <p>
        The text, design and branding on this website belong to {company.name} unless stated otherwise. Please do not copy
        them for commercial use without our permission. Product and brand names of other companies belong to their owners.
      </p>

      <h2>Links to other websites</h2>
      <p>
        This website links to services such as Google Maps and WhatsApp. We are not responsible for the content or practices
        of those websites.
      </p>

      <h2>Limitation</h2>
      <p>
        To the extent permitted by law, we are not liable for any loss arising from reliance on the general information on this
        website without a site-specific assessment and written quotation from us.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. Courts at Erode, Tamil Nadu shall have jurisdiction.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to <a href={`mailto:${company.email}`}>{company.email}</a>. See also our{' '}
        <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
