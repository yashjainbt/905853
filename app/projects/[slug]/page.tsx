
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { compileMDX } from 'next-mdx-remote/rsc';
import rehypeSlug from 'rehype-slug';

import {
  getMdxEntryBySlug,
  getMdxEntries,
  getTableOfContents,
} from '@/lib/mdx';

import { buildMetadata } from '@/lib/seo';
import ProjectTableOfContents from '@/components/projects/ProjectTableOfContents';

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getMdxEntries('projects').map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getMdxEntryBySlug('projects', slug);

  if (!entry) {
    return buildMetadata({
      title: 'Project Not Found',
      description: 'Project unavailable',
      path: '/projects',
    });
  }

  return buildMetadata({
    title: `${entry.frontmatter.title} | Yash Jain`,
    description: entry.frontmatter.description,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entries = getMdxEntries('projects');
  const entry = entries.find((item) => item.slug === slug);

  if (!entry) {
    notFound();
  }

  const { content } = await compileMDX({
    source: entry.content,
    options: {
      mdxOptions: {
        rehypePlugins: [rehypeSlug],
      },
    },
  });

  const tocItems = getTableOfContents(entry.content);

  const currentIndex = entries.findIndex((item) => item.slug === slug);
  const previousProject = entries[currentIndex + 1];
  const nextProject = entries[currentIndex - 1];

  return (
    <article className="section-spacing">
      <div className="section-container">
        <header className="max-w-4xl">
          <Link
            href="/projects"
            className="text-sm text-brand-accent hover:text-brand-accentHover"
          >
            ← All projects
          </Link>

          <p className="mt-8 text-sm text-base-muted">
            {entry.frontmatter.date || 'Research Project'}
            {' · '}
            {entry.readingTime}
          </p>

          <h1 className="mt-3 font-heading text-3xl font-bold leading-tight md:text-4xl">
            {entry.frontmatter.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-base-muted md:text-lg">
            {entry.frontmatter.description}
          </p>
        </header>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,780px)_220px] lg:justify-between lg:gap-16">
          <div className="min-w-0">
            <div className="blog-prose font-body not-prose:[font-family:var(--font-inter)]">
              {content}
            </div>
          </div>

          <ProjectTableOfContents items={tocItems} />
        </div>

        <nav
          aria-label="Project navigation"
          className="mt-16 grid gap-6 border-t border-base-border pt-8 sm:grid-cols-2"
        >
          <div>
            {previousProject && (
              <Link
                href={`/projects/${previousProject.slug}`}
                className="group block"
              >
                <span className="text-xs uppercase tracking-wider text-base-muted">
                  Previous project
                </span>
                <span className="mt-2 block font-heading font-semibold text-brand-accent group-hover:text-brand-accentHover">
                  ← {previousProject.frontmatter.title}
                </span>
              </Link>
            )}
          </div>

          <div className="sm:text-right">
            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group block"
              >
                <span className="text-xs uppercase tracking-wider text-base-muted">
                  Next project
                </span>
                <span className="mt-2 block font-heading font-semibold text-brand-accent group-hover:text-brand-accentHover">
                  {nextProject.frontmatter.title} →
                </span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}
