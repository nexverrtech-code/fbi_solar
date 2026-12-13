import { Link } from 'react-router-dom';
import { LegalPage } from './LegalPage';
import { company, fullAddress } from '../data/company';
import { getSeo } from '../data/seo';

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      crumbs={getSeo('/privacy-policy').breadcrumbs}
      intro="This page explains, in plain language, what happens to your information when you use this website."
    >
      <h2>Who we are</h2>
      <p>
        This website belongs to {company.name} ("we", "us"), {fullAddress.join(', ')}. You can contact us at{' '}
        <a href={`mailto:${company.email}`}>{company.email}</a>.
      </p>

      <h2>What this website does not do</h2>
      <ul>
        <li>It does not have user accounts, logins or online payments.</li>
        <li>It does not use analytics, advertising or tracking scripts.</li>
        <li>It does not set cookies of its own.</li>
        <li>It does not store the details you type into our forms, either on a server or in your browser.</li>
      </ul>

      <h2>How the enquiry and service forms work</h2>
      <p>
        Our forms ask for your name, mobile number, city or location, the product or service you are interested in, and a
        message. Your email address is optional. When you press <strong>Send via WhatsApp</strong> or{' '}
        <strong>Send via Email</strong>, the website only prepares a message with these details and opens WhatsApp or your own
        email application. Nothing is sent until you review the message and press Send in that application.
      </p>
      <p>
        Once you send it, your message is delivered through WhatsApp (operated by WhatsApp LLC / Meta) or through your email
        provider. Those services handle your message under their own privacy policies.
      </p>

      <h2>How we use your enquiry</h2>
      <p>We use the details you send us only to:</p>
      <ul>
        <li>reply to your enquiry or service request;</li>
        <li>arrange a site visit, quotation, installation or service, if you ask for one; and</li>
        <li>keep a record of our communication with you about that enquiry.</li>
      </ul>
      <p>We do not sell your information, and we do not share it with others except where needed to provide the service you asked for or where required by law.</p>

      <h2>Map</h2>
      <p>
        The Contact page can show a Google Map. The map is loaded from Google only if you press <strong>Show map</strong>.
        Opening the map or the "Get directions" link takes you to Google, whose privacy policy then applies.
      </p>

      <h2>Hosting</h2>
      <p>
        Like most websites, our hosting provider may automatically record basic technical information such as IP address,
        browser type and the pages requested, to deliver the site and keep it secure. We do not use this information to
        identify visitors.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to tell you what enquiry details we hold about you, to correct them, or to delete our copies of your
        messages, by writing to <a href={`mailto:${company.email}`}>{company.email}</a>. We will respond within a reasonable
        time.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If the way this website handles information changes, we will update this page and the date above. Please also see our{' '}
        <Link to="/terms">Terms &amp; Conditions</Link>.
      </p>
    </LegalPage>
  );
}
