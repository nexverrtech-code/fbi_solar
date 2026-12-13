import type { ReactNode } from 'react';
import { PageBanner } from '../components/ui/PageBanner';
import type { Crumb } from '../data/seo';

export const LEGAL_UPDATED = '11 December 2026';

export function LegalPage({ title, crumbs, intro, children }: { title: string; crumbs: Crumb[]; intro: string; children: ReactNode }) {
  return (
    <>
      <PageBanner crumbs={crumbs} title={title} intro={intro} />
      <section className="section bg-white">
        <div className="container-site">
          <div className="prose-legal mx-auto max-w-3xl">
            <p className="!text-sm !text-muted">Last updated: {LEGAL_UPDATED}</p>
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
