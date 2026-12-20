
import { skills } from '@/content/skills';
import Reveal from '@/components/ui/Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section-spacing bg-base-alt">
      <div className="section-container">
        <Reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Technical Capabilities
            </p>

            <h2 className="mt-4 font-heading text-3xl font-semibold text-base-foreground">
              Skills & Expertise
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-base-muted text-justify">
              A multidisciplinary skill set developed through academic
              coursework, research projects, laboratory work, and
              professional experience in the medical-device sector.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <article
                key={group.number}
                className="border-t border-base-border pt-5"
              >
                <p className="text-sm font-semibold tracking-wider text-accent">
                  {group.number}
                </p>

                <h3 className="mt-4 font-heading text-xl font-semibold leading-snug text-base-foreground">
                  {group.category}
                </h3>

                <ul className="mt-6 space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-base-border pb-2 text-sm leading-relaxed text-base-foreground"
                    >
                      {item}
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
