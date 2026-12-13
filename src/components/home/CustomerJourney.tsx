import { ProcessSteps } from '../ui/ProcessSteps';
import { customerJourney } from '../../data/faqs';

/** Four-stage journey shared by solar and water work (home page). */
export function CustomerJourney({ headingId = 'journey-heading', dark = false }: { headingId?: string; dark?: boolean }) {
  return (
    <div>
      <h2 id={headingId} className={`max-w-xl !text-[clamp(1.45rem,1.25rem+0.8vw,2rem)] ${dark ? '!text-white' : ''}`}>
        From your first enquiry to installation.
      </h2>
      <div className="mt-8 md:mt-10">
        <ProcessSteps steps={customerJourney} dark={dark} />
      </div>
    </div>
  );
}
