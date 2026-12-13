import { ArrowDownRight, FileDown, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SplunkConsole } from './SplunkConsole';

export function Hero() {
  const { language, t } = useLanguage();

  return (
    <section
      id="top"
      className="hero-telemetry-grid relative border-b border-[#1F2937] pt-22 pb-14 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Monumental Identity & Action Band */}
        <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_auto] lg:items-center gap-8 lg:gap-12">
          {/* Left Column: Badges, Name, Subtitle & CTAs */}
          <div className="order-last lg:order-first flex flex-col items-start min-w-0">
            <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="inline-flex items-center gap-2.5 rounded-md border border-[#1F2937] bg-[#111827]/88 px-3.5 py-1.5 font-mono meta-text text-[#D1D5DB]">
                <span className="h-2 w-2 rounded-full bg-[#10B981] shrink-0" aria-hidden="true" />
                <span>{t.hero.badge}</span>
              </div>

              <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-md border border-[#1F2937] bg-[#0C1220]/88 px-3.5 py-1.5 meta-text text-[#9CA3AF]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
                  <span className="text-[#E5E7EB] font-medium">{t.hero.locationBadge}</span>
                </span>
                <span className="hidden sm:inline text-[#374151]" aria-hidden="true">
                  |
                </span>
                <span className="text-[#9CA3AF]">{t.hero.locationAvailability}</span>
              </div>
            </div>

            <h1
              translate="no"
              className="mt-5 text-[clamp(2.25rem,5.4vw,4.35rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#F9FAFB] text-balance"
            >
              {t.hero.name}
            </h1>

            <p className="mt-4 max-w-[64ch] body-copy text-[#D1D5DB]">{t.hero.subtitle}</p>

            <div className="mt-7 flex w-full sm:w-auto flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <a
                href="#detection-lab"
                className="inline-flex items-center justify-center sm:justify-start gap-2 rounded-md bg-[#10B981] px-5 py-2.5 min-h-[44px] meta-text font-semibold text-[#04120C] hover:bg-[#34D399] interactive-surface"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <div className="inline-flex items-stretch justify-between sm:justify-start rounded-md border border-[#273449] bg-[#111827] meta-text overflow-hidden focus-within:border-[#10B981]/70">
                <span className="inline-flex items-center gap-2 px-3.5 py-2.5 text-[#D1D5DB] font-medium border-r border-[#1F2937]">
                  <FileDown className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                  <span>{t.hero.resumeLabel}</span>
                </span>
                <div className="inline-flex items-stretch">
                  <a
                    href="/resumes/Diego_Rivera_Resume_EN.pdf"
                    download="Diego_Rivera_Resume_EN.pdf"
                    aria-label={t.hero.resumeEnAria}
                    className={`inline-flex items-center justify-center min-w-[44px] px-3.5 py-2.5 font-mono font-semibold interactive-surface border-r border-[#1F2937] ${
                      language === 'en'
                        ? 'bg-[#162032] text-[#10B981] hover:bg-[#1E2B42]'
                        : 'text-[#D1D5DB] hover:bg-[#162032] hover:text-[#F9FAFB]'
                    }`}
                  >
                    {t.hero.resumeEn}
                  </a>
                  <a
                    href="/resumes/Diego_Rivera_Curriculum_ES.pdf"
                    download="Diego_Rivera_Curriculum_ES.pdf"
                    aria-label={t.hero.resumeEsAria}
                    className={`inline-flex items-center justify-center min-w-[44px] px-3.5 py-2.5 font-mono font-semibold interactive-surface ${
                      language === 'es'
                        ? 'bg-[#162032] text-[#10B981] hover:bg-[#1E2B42]'
                        : 'text-[#D1D5DB] hover:bg-[#162032] hover:text-[#F9FAFB]'
                    }`}
                  >
                    {t.hero.resumeEs}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Circular Portrait */}
          <div className="order-first lg:order-last flex justify-start lg:justify-end lg:self-center">
            <img
              src="/profile.png"
              alt={t.hero.portraitAlt}
              width={269}
              height={269}
              fetchPriority="high"
              className="w-[173px] h-[173px] sm:w-[211px] sm:h-[211px] lg:w-[269px] lg:h-[269px] rounded-full object-cover ring-1 ring-[#1F2937] shrink-0"
            />
          </div>
        </div>

        {/* Full-Width Interactive Splunk SPL Detection Console Stage */}
        <div className="mt-9 sm:mt-12">
          <SplunkConsole />
        </div>
      </div>
    </section>
  );
}
