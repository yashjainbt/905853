import { researchAreas, researchIntro } from '@/content/research';
import Reveal from '@/components/ui/Reveal';

export default function ResearchFocus() {
  return (
    <section id="research" className="section-spacing bg-base-alt">
      <div className="section-container">
        <Reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Research Profile
            </p>

            <h2 className="mt-4 font-heading text-3xl font-semibold text-base-foreground">
              Research & Technical Focus
            </h2>

            <p className="mt-5 max-w-4xl text-base leading-relaxed text-base-muted text-justify">
              {researchIntro}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {researchAreas.map((area) => (
              <article
                key={area.number}
                className="border-t border-base-border pt-5"
              >
                <p className="text-sm font-semibold tracking-wider text-accent">
                  {area.number}
                </p>

                <h3 className="mt-4 font-heading text-xl font-semibold leading-snug text-base-foreground">
                  {area.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-base-muted text-justify">
                  {area.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {area.topics.map((topic) => (
                    <li
                      key={topic}
                      className="border-b border-base-border pb-2 text-sm text-base-foreground"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
