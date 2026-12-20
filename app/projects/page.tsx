
import Image from 'next/image';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { projectConfig } from '@/lib/projects.config';

export const metadata = buildMetadata({
  title: 'Projects | Yash Jain',
  description:
    'Research projects in biotechnology, biomedical devices, computational modelling and biomedical signal processing.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <section className="section-spacing">
      <div className="section-container">
        <header className="max-w-3xl">
          <h1 className="font-heading text-3xl font-bold md:text-4xl">
            Projects
          </h1>

          <p className="mt-4 text-base leading-relaxed text-base-muted">
            A collection of academic research, computational modelling,
            biomedical engineering and experimental projects.
          </p>
        </header>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectConfig.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              aria-label={`Read case study: ${project.title}`}
              className="group block rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-4"
            >
              <article className="card-surface h-full overflow-hidden transition-smooth duration-300 group-hover:-translate-y-1 group-hover:shadow-subtleHover">
                <div className="relative aspect-[4/3] overflow-hidden bg-base-alt">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-5">
                  <p className="text-xs text-brand-accent">
                    {project.category}
                  </p>

                  <h2 className="mt-2 font-heading text-lg font-semibold">
                    {project.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-base-muted">
                    {project.shortDescription}
                  </p>

                  <p className="mt-5 text-sm font-medium text-brand-accent group-hover:text-brand-accentHover">
                    Read case study →
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
