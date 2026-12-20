
'use client';

import { useEffect, useState } from 'react';

type TocItem = {
  id: string;
  title: string;
  level: number;
};

type ProjectTableOfContentsProps = {
  items: TocItem[];
};

export default function ProjectTableOfContents({
  items,
}: ProjectTableOfContentsProps) {
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!items.length) return;

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-15% 0px -70% 0px',
        threshold: 0,
      }
    );

    headings.forEach((heading) => observer.observe(heading));

    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  const contentsList = (
    <ul className="space-y-3">
      {items.map((item) => {
        const isActive = activeId === item.id;

        return (
          <li
            key={item.id}
            className={item.level === 3 ? 'ml-3' : ''}
          >
            <a
              href={`#${item.id}`}
              onClick={() => {
                setActiveId(item.id);
                setIsOpen(false);
              }}
              aria-current={isActive ? 'location' : undefined}
              className={`block text-sm transition-colors ${
                isActive
                  ? 'font-semibold text-brand-accent'
                  : 'text-base-muted hover:text-brand-accent'
              }`}
            >
              {item.title}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Mobile contents navigation */}
      <div className="mb-8 lg:hidden">
        <div className="rounded-card border border-base-border bg-base-surface">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            className="flex w-full items-center justify-between p-4 text-sm font-semibold"
          >
            <span>On this page</span>
            <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
          </button>

          {isOpen && (
            <div className="border-t border-base-border px-4 py-4">
              {contentsList}
            </div>
          )}
        </div>
      </div>

      {/* Desktop sticky contents navigation */}
      <aside className="hidden lg:block">
        <nav
          aria-label="On this page"
          className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto border-l border-base-border pl-5"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-base-muted">
            On this page
          </p>

          {contentsList}
        </nav>
      </aside>
    </>
  );
}
