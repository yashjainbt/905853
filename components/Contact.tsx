
import Link from 'next/link';
import { contactContent } from '@/content/contact';
import Reveal from '@/components/ui/Reveal';

export default function Contact() {
  return (
    <section id="contact" className="section-spacing bg-base-alt">
      <div className="section-container">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">

            {/* Closing statement */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Get in Touch
              </p>

              <h2 className="mt-5 max-w-xl font-heading text-3xl font-semibold leading-tight text-base-foreground md:text-4xl">
                Let&apos;s connect and explore meaningful opportunities.
              </h2>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-base-muted text-justify">
                {contactContent.supportingLine}
              </p>
            </div>

            {/* Contact information */}
            <div className="lg:pt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-base-muted">
                Contact Information
              </p>

              <div className="mt-5">
                <div className="border-t border-base-border py-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-base-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${contactContent.email}`}
                    className="mt-2 inline-block break-all text-base text-base-foreground transition-colors hover:text-accent"
                  >
                    {contactContent.email}
                  </a>
                </div>

                <div className="border-t border-base-border py-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-base-muted">
                    Phone
                  </p>
                  <a
                    href={`tel:${contactContent.phone.replace(/\s/g, '')}`}
                    className="mt-2 inline-block text-base text-base-foreground transition-colors hover:text-accent"
                  >
                    {contactContent.phone}
                  </a>
                </div>

                <div className="border-t border-b border-base-border py-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-base-muted">
                    LinkedIn
                  </p>
                  <Link
                    href={contactContent.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block break-all text-base text-base-foreground transition-colors hover:text-accent"
                  >
                    linkedin.com/in/yashjainbt
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
}
