
import { aboutContent } from '@/content/about';
import Reveal from '@/components/ui/Reveal';

export default function About() {
  return (
    <section id="about" className="section-spacing bg-base-alt">
      <div className="section-container">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">

            {/* Biography */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                About
              </p>

              <h2 className="mt-5 max-w-3xl font-heading text-3xl font-semibold leading-tight text-base-foreground md:text-4xl">
                {aboutContent.headline}
              </h2>

              <p className="mt-5 text-sm font-medium text-accent">
                {aboutContent.positioning}
              </p>

              <div className="mt-7 space-y-5 text-justify text-base leading-relaxed text-base-muted">
                <p>{aboutContent.paragraph1}</p>
                <p>{aboutContent.paragraph2}</p>
                <p>{aboutContent.paragraph3}</p>
              </div>
            </div>

            {/* Portrait placeholder */}
            <div className="lg:pt-10">
              <div className="flex aspect-[4/5] w-full max-w-md items-center justify-center border border-base-border bg-base">
                <div className="text-center">
                  <span className="font-heading text-5xl text-base-muted/40">
                    YJ
                  </span>
                  <p className="mt-3 text-xs uppercase tracking-widest text-base-muted">
                    Portrait
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic and professional details */}
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-base-border pt-8 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-base-muted">
                Current academic position
              </p>
              <p className="mt-3 text-base font-medium text-base-foreground">
                {aboutContent.education}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-base-muted">
                Professional exposure
              </p>
              <p className="mt-3 text-base font-medium text-base-foreground">
                {aboutContent.experience}
              </p>
            </div>
          </div>

          {/* Research and professional focus */}
          <div className="mt-12 border-t border-base-border pt-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-base-muted">
              Research & Professional Focus
            </p>

            <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {aboutContent.focusAreas.map((area) => (
                <p
                  key={area}
                  className="border-b border-base-border pb-3 text-sm text-base-foreground"
                >
                  {area}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
