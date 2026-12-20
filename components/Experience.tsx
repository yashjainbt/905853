import Reveal from '@/components/ui/Reveal';

type ExperienceBlock = {
  role: string;
  organization: string;
  affiliation?: string;
  duration: string;
  category: 'education' | 'research' | 'industry';
  project?: string;
  bullets?: string[];
  summary?: string;
};

const experienceBlocks: ExperienceBlock[] = [
  {
    role: 'M.Tech. Biomedical Devices',
    organization: 'Indian Institute of Technology Indore (IIT Indore)',
    duration: '2026 – 2028',
    category: 'education',
    summary: 'Currently pursuing postgraduate studies in biomedical devices and healthcare technology.',
  },
  {
    role: 'Junior Research Fellow (JRF)',
    organization: 'Amity Institute of Biotechnology, Amity University, Noida',
    duration: 'September 2025 – December 2025',
    category: 'research',
    project:
      'EGFR-targeted Affimer recombinant proteins for siRNA/drug-loaded cubosomes in drug-resistant TNBC (ANRF-funded).',
    bullets: [
      'Designed experimental workflows for targeted therapeutic delivery systems and preclinical evaluation.',
      'Conducted literature reviews to support experimental design and translational research planning.',
      'Assisted in procurement and laboratory setup for in vitro and in vivo studies.',
      'Prepared structured frameworks for experimental execution, data analysis, and scientific reporting.',
      'Performed animal handling, including subcutaneous and tail vein injections, blood collection, and dissection procedures.',
    ],
  },
  {
    role: 'Quality Control Specialist',
    organization: 'Consure Medical (QnQ Design & Development), New Delhi',
    duration: 'March 2024 – June 2025',
    category: 'industry',
    bullets: [
      'Managed ISO 13485-compliant documentation systems, including BOMs, DHRs, Document Change Authorizations, and Lot Release protocols.',
      'Performed quality inspections and maintained First Article Inspection (FAI) reports to ensure manufacturing and regulatory adherence.',
      'Supported post-market surveillance and supplier management activities, enhancing compliance with EU MDR standards.',
      'Assisted in clinical evaluation data collection, literature review, and report preparation.',
      'Participated in ISO 13485 recertification, EU MDR certification, and US FDA surveillance audits.',
    ],
  },
  {
    role: 'B.Tech. Biotechnology',
    organization: 'Meerut Institute of Engineering and Technology',
    affiliation: 'Affiliated to Dr. A.P.J. Abdul Kalam Technical University, Lucknow',
    duration: '2020 – 2024',
    category: 'education',
    summary:
      'Undergraduate thesis: “Cytotoxicity Assessment of Lead Acetate and Cobalt Nitrate on MDA-MB-231 Cell Line using MTT assay.”',
  },
  {
    role: 'Summer Research Intern',
    organization: 'Indian Institute of Technology Guwahati',
    duration: 'June 2023 – July 2023',
    category: 'research',
    summary:
      'Contributed to studies on physicochemical characteristics of water samples and material synthesis for pollutant adsorption applications.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-spacing">
      <div className="section-container">
        <Reveal>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Professional Journey
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold text-base-foreground">
              Academic & Work Experience
            </h2>
            <p className="mt-3 max-w-[750px] text-base leading-relaxed text-base-muted">
              Academic training, research experience, and professional
              exposure across biomedical research and medical-device quality.
            </p>
          </div>

          <div className="relative mt-12 space-y-10 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-brand-accent/30 md:space-y-12">
            {experienceBlocks.map((item) => {
              const isExpanded =
                item.category === 'research' || item.category === 'industry';

              return (
                <article
                  key={`${item.role}-${item.duration}`}
                  className="relative grid grid-cols-1 gap-3 pl-8 md:grid-cols-[210px_minmax(0,1fr)] md:gap-10"
                >
                  <span className="absolute left-0 top-[7px] h-[11px] w-[11px] rounded-full border-2 border-brand-accent bg-base" />

                  <div>
                    <p className="text-sm font-medium text-base-muted">
                      {item.duration}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-xl font-semibold text-base-text">
                      {item.role}
                    </h3>

                    <p className="mt-2 text-base text-base-muted">
                      {item.organization}
                    </p>

                    {item.affiliation && (
                      <p className="mt-1 text-sm text-base-muted">
                        {item.affiliation}
                      </p>
                    )}

                    {item.project && (
                      <p className="mt-4 text-sm leading-relaxed text-base-muted">
                        <span className="font-semibold text-base-text">
                          Research project: 
                        </span>{' '}
                        {item.project}
                      </p>
                    )}

                    {item.bullets && isExpanded && (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-base-muted">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {item.summary && (
                      <p className="mt-3 text-sm leading-relaxed text-base-muted">
                        {item.summary}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
