import { useState } from 'react';
import { PageBanner } from '../components/ui/PageBanner';
import { Reveal } from '../components/ui/Reveal';
import { ContactCTA } from '../components/home/ContactCTA';
import { ProjectCaseStudy } from '../components/home/ProjectCaseStudy';
import { projects, projectsPublished } from '../data/projects';
import { getSeo } from '../data/seo';
import NotFound from './NotFound';
import type { CategoryId } from '../types';

const filters: { id: 'all' | CategoryId; label: string }[] = [
  { id: 'all', label: 'All projects' },
  { id: 'solar', label: 'Solar' },
  { id: 'water', label: 'Water' },
];

/** Only genuine projects. While src/data/projects.ts is empty this route shows the 404 page. */
export default function Projects() {
  const [filter, setFilter] = useState<'all' | CategoryId>('all');
  if (!projectsPublished) return <NotFound />;
  const seo = getSeo('/projects');
  const shown = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <PageBanner crumbs={seo.breadcrumbs} eyebrow="Our work" title="Projects" intro="Selected solar and water projects we have completed." />
      <section aria-label="Project case studies" className="section bg-white">
        <div className="container-site">
          <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 rounded-[var(--radius-sm)] border px-4 text-sm font-semibold ${
                  filter === f.id ? 'border-forest bg-forest text-white' : 'border-line-strong bg-white text-ink hover:border-forest/50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="space-y-14">
            {shown.map((p, i) => (
              <Reveal key={p.id}>
                <ProjectCaseStudy project={p} index={i} headingLevel="h2" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
