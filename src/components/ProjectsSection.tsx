import { useState } from 'react';
import {
  Activity,
  Archive,
  ChevronDown,
  ExternalLink,
  Lock,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function ProjectSchematic({ id }: { id: string }) {
  if (id === 'roma-v') {
    return (
      <div
        aria-hidden="true"
        translate="no"
        className="border-b border-[#1F2937] bg-[#0B111E] px-5 py-3.5 font-mono meta-text flex flex-wrap items-center justify-between gap-2.5"
      >
        <div className="flex items-center gap-2 text-[#10B981]">
          <Stethoscope className="h-4 w-4 shrink-0" />
          <span>PWA • ES / EN</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[#9CA3AF]">
          <span className="text-[#38BDF8]">Rome V</span>
          <span>/</span>
          <span>Clinical ↔ Research</span>
          <span>/</span>
          <span className="inline-flex items-center gap-1 text-[#D1D5DB]">
            <Lock className="h-3.5 w-3.5 text-[#10B981]" />
            PIN
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      translate="no"
      className="border-b border-[#1F2937] bg-[#0B111E] px-5 py-3.5 font-mono meta-text flex flex-wrap items-center justify-between gap-2.5"
    >
      <div className="flex items-center gap-2 text-[#38BDF8]">
        <Activity className="h-4 w-4 shrink-0" />
        <span>HL7 FHIR → FastAPI</span>
      </div>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[#9CA3AF]">
        <span>PostgreSQL</span>
        <span>/</span>
        <span className="inline-flex items-center gap-1 text-[#10B981]">
          <ShieldCheck className="h-3.5 w-3.5" />
          API Security
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { t } = useLanguage();
  const [archiveOpen, setArchiveOpen] = useState(false);

  return (
    <section id="projects" className="scroll-mt-20 border-b border-[#1F2937] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <h2 className="section-heading">{t.projects.heading}</h2>
          <p className="mt-3 body-copy max-w-[65ch]">{t.projects.subtitle}</p>
        </div>

        {/* Tier 2: Full-Stack & Healthcare Security Builds */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {t.projects.items.map((project) => (
            <article
              key={project.id}
              className="flex flex-col rounded-lg border border-[#1F2937] bg-[#111827] hover:border-[#10B981]/50 hover:bg-[#162032]/65 interactive-surface overflow-hidden"
            >
              <ProjectSchematic id={project.id} />

              <div className="p-5 sm:p-7 flex-1 flex flex-col">
                <h3 className="text-base font-bold tracking-[-0.015em] text-[#F9FAFB]">
                  {project.title}
                </h3>
                <p className="mt-1 meta-text font-medium text-[#38BDF8]">{project.role}</p>

                <p className="mt-4 body-copy">{project.summary}</p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#1F2937] pt-5">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 body-copy text-[#D1D5DB]">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#10B981] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-[#1F2937]">
                  <p translate="no" className="font-mono meta-text text-[#9CA3AF]">
                    {project.stack.join('  ·  ')}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Tier 3: Understated Collapsible Earlier Web Engineering Archive (2018-2024) */}
        <div className="mt-8 rounded-lg border border-[#1F2937]/90 bg-[#0C1220]/75 overflow-hidden">
          <button
            type="button"
            onClick={() => setArchiveOpen((prev) => !prev)}
            aria-expanded={archiveOpen}
            aria-controls="legacy-web-archive"
            className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 px-5 py-4 text-left hover:bg-[#111827]/75 interactive-surface cursor-pointer"
          >
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <Archive
                className="h-4 w-4 text-[#9CA3AF] shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                  <span className="meta-text font-semibold text-[#E5E7EB]">
                    {t.projects.archive.heading}
                  </span>
                  <span className="font-mono meta-text text-[#9CA3AF] tabular-nums">
                    {t.projects.archive.countLabel}
                  </span>
                </div>
                <p className="meta-text text-[#9CA3AF] mt-0.5">{t.projects.archive.subtitle}</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 self-start sm:self-auto font-mono meta-text font-medium text-[#D1D5DB] shrink-0">
              <span>
                {archiveOpen
                  ? t.projects.archive.toggleCollapse
                  : t.projects.archive.toggleExpand}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  archiveOpen ? 'rotate-180 text-[#10B981]' : ''
                }`}
                aria-hidden="true"
              />
            </span>
          </button>

          {archiveOpen && (
            <div
              id="legacy-web-archive"
              className="border-t border-[#1F2937] bg-[#090D16]/65 p-4 sm:p-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {t.projects.archive.items.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col rounded-md border border-[#1F2937] bg-[#111827] p-4 hover:border-[#2C394E] interactive-surface min-w-0"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        translate="no"
                        className="font-mono text-[0.75rem] leading-none font-medium text-[#9CA3AF] rounded border border-[#1F2937] bg-[#0B111E] px-2 py-1"
                      >
                        {item.source}
                      </span>
                    </div>

                    <h3 className="meta-text font-semibold text-[#E5E7EB] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 flex-1 meta-text text-[#9CA3AF]">{item.description}</p>

                    <div
                      translate="no"
                      className="mt-3 pt-2.5 border-t border-[#1F2937] font-mono meta-text text-[#9CA3AF] break-words"
                    >
                      {item.stack}
                    </div>

                    <div className="mt-2.5 pt-2.5 border-t border-[#1F2937]/75">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.linkLabel}: ${item.title}`}
                        className="inline-flex items-center gap-1.5 min-h-[32px] font-mono meta-text font-medium text-[#38BDF8] hover:text-[#10B981] interactive-surface"
                      >
                        <span>{item.linkLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
