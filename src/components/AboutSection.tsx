import { MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-20 border-b border-[#1F2937] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-14 items-start">
          {/* Grounded First-Person Narrative */}
          <div>
            <h2 className="section-heading">{t.about.heading}</h2>

            <div className="mt-5 sm:mt-6 space-y-4 max-w-[65ch]">
              {t.about.paragraphs.map((paragraph, index) => (
                <p key={index} className="body-copy text-[#D1D5DB]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Structured Profile Facts Ledger */}
          <aside
            aria-label={t.about.factsAria}
            className="rounded-lg border border-[#1F2937] bg-[#111827] divide-y divide-[#1F2937] lg:mt-2"
          >
            {t.about.facts.map((fact, idx) => (
              <div key={fact.label} className="p-4 sm:p-5">
                <div className="flex items-center gap-2 meta-text text-[#9CA3AF]">
                  {idx === 0 && (
                    <MapPin className="h-3.5 w-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
                  )}
                  <span>{fact.label}</span>
                </div>
                <div
                  className={`mt-1.5 text-base font-medium leading-snug ${
                    idx === 0 ? 'text-[#F9FAFB]' : 'text-[#D1D5DB]'
                  }`}
                >
                  {fact.value}
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
