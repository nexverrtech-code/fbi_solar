import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Arrow } from '../ui/Button';
import { Picture } from '../ui/Picture';
import { Reveal } from '../ui/Reveal';
import { projects, projectsPublished } from '../../data/projects';
import type { Project } from '../../types';

/** One project told as a short case study: photo on one side, requirement → solution → work on the other. */
export function ProjectCaseStudy({ project, index, headingLevel = 'h3' }: { project: Project; index: number; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  const water = project.category === 'water';
  const rows: [string, string | undefined][] = [
    ['Requirement', project.requirement],
    ['Solution', project.solution],
    ['Work completed', project.workDone],
  ];
  return (
    <article className={`grid items-center gap-6 md:grid-cols-2 md:gap-12 ${index % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
      <div className="relative overflow-hidden rounded-[var(--radius-md)] bg-ivory-200">
        <Picture image={project.image} className="aspect-[4/3] w-full object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        <span aria-hidden="true" className={`absolute top-0 left-0 h-1 w-20 ${water ? 'bg-water' : 'bg-gold'}`} />
      </div>
      <div>
        <p className={`eyebrow eyebrow-plain mb-3 ${water ? 'eyebrow-water' : 'eyebrow-solar'}`}>
          {project.solutionType}
          {project.capacity && <> · {project.capacity}</>}
        </p>
        <Heading className="!text-[clamp(1.3rem,1.15rem+0.6vw,1.7rem)]">{project.title}</Heading>
        <p className="mt-2 flex items-center gap-1.5 text-[0.9rem] text-muted">
          <MapPin className="size-4" aria-hidden="true" /> {project.location}
          {project.completed && <span> · Completed {project.completed}</span>}
        </p>
        <p className="mt-4 text-ink/85">{project.details}</p>
        {rows.some(([, v]) => v) && (
          <dl className="mt-5 divide-y divide-line border-y border-line text-[0.93rem]">
            {rows
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                  <dt className="font-semibold text-ink">{k}</dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
          </dl>
        )}
      </div>
    </article>
  );
}

/** Home page selection. Renders nothing until genuine projects exist in src/data/projects.ts. */
export function ProjectsShowcase() {
  if (!projectsPublished) return null;
  return (
    <section aria-labelledby="projects-heading" className="section">
      <div className="container-site">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4">Our work</p>
            <h2 id="projects-heading">Installation stories</h2>
          </div>
          <Link to="/projects" className="group arrow-link text-forest">
            View all projects <Arrow />
          </Link>
        </div>
        <div className="space-y-14">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal key={p.id}>
              <ProjectCaseStudy project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
