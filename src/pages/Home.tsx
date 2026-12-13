import { DualElementHero } from '../components/home/DualElementHero';
import { EditorialSolutions } from '../components/home/EditorialSolutions';
import { IndustriesServed } from '../components/home/IndustriesServed';
import { CompanyIntroduction } from '../components/home/CompanyIntroduction';
import { ProjectsShowcase } from '../components/home/ProjectCaseStudy';
import { ContactCTA } from '../components/home/ContactCTA';

/**
 * Home: hero + trust strip, solutions showcase, industries, company introduction
 * (with values and customer journey), genuine projects (only when available), contact.
 */
export default function Home() {
  return (
    <>
      <DualElementHero />
      <EditorialSolutions />
      <IndustriesServed />
      <CompanyIntroduction />
      <ProjectsShowcase />
      <ContactCTA variant="full" />
    </>
  );
}
