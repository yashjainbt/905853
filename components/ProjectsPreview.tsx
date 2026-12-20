
import Image from 'next/image';
import Link from 'next/link';
import { projectConfig } from '@/lib/projects.config';
import Reveal from '@/components/ui/Reveal';

export default function ProjectsPreview() {
  const featured = projectConfig.filter((project) => project.featured);

  return (
    <section id="projects-preview" className="section-spacing">
      <div className="section-container">
        <Reveal>
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-2xl font-semibold">
              Projects
            </h2>

            <Link
              href="/projects"
              className="text-sm text-brand-accent hover:text-brand-accentHover"
            >
              View all projects →
            </Link>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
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

                    <h3 className="mt-2 font-heading text-lg font-semibold">
                      {project.title}
                    </h3>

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
        </Reveal>
      </div>
    </section>
  );
}
