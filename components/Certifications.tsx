
import { certifications } from '@/content/certifications';
import Reveal from '@/components/ui/Reveal';

export default function Certifications() {
  return (
    <section id="certifications" className="section-spacing">
      <div className="section-container">
        <Reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Credentials & Recognition
            </p>

            <h2 className="mt-4 font-heading text-3xl font-semibold text-base-foreground">
              Certifications & Achievements
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
            {/* Academic achievements */}
            <div className="border-t border-base-border pt-5">
              <p className="text-sm font-semibold tracking-wider text-accent">
                01
              </p>

              <h3 className="mt-4 font-heading text-xl font-semibold text-base-foreground">
                Academic Achievements
              </h3>

              <div className="mt-7 space-y-7">
                {certifications.achievements.map((item) => (
                  <article key={item.title}>
                    <h4 className="font-heading text-lg font-semibold text-base-foreground">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-relaxed text-base-muted">
                      {item.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                      <p className="text-sm text-base-foreground">
                        <span className="text-base-muted">Score: </span>
                        {item.score}
                      </p>

                      <p className="text-sm text-base-foreground">
                        <span className="text-base-muted">All India Rank: </span>
                        {item.rank}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Training and development */}
            <div className="border-t border-base-border pt-5">
              <p className="text-sm font-semibold tracking-wider text-accent">
                02
              </p>

              <h3 className="mt-4 font-heading text-xl font-semibold text-base-foreground">
                Training & Professional Development
              </h3>

              <div className="mt-7 space-y-6">
                {certifications.training.map((item) => (
                  <article
                    key={item.title}
                    className="border-b border-base-border pb-5"
                  >
                    <h4 className="font-heading text-lg font-semibold text-base-foreground">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm text-base-muted">
                      {item.organization}
                    </p>

                    <p className="mt-1 text-xs text-base-muted">
                      {item.duration}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


