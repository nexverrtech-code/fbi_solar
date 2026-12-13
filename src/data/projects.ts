import type { Project } from '../types';

/**
 * Genuine completed projects only.
 *
 * This list is intentionally empty. While it is empty, the Projects page,
 * its navigation links, the home page projects section and its sitemap entry
 * stay unpublished. Add real projects (with real photos placed in
 * public/images/projects/) and everything switches on automatically.
 *
 * Example entry:
 * {
 *   id: 'thindal-residence-rooftop',
 *   title: 'Rooftop solar for a residence',
 *   location: 'Thindal, Erode',
 *   category: 'solar',
 *   solutionType: 'Residential Rooftop Solar',
 *   details: 'Short, factual description of the work carried out.',
 *   completed: '2025',
 *   image: { src: '/images/projects/thindal-residence-rooftop.webp', alt: '...', width: 1200, height: 900 },
 * },
 */
export const projects: Project[] = [];

export const projectsPublished = projects.length > 0;
