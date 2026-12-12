import { ArrowUpRight, BadgeCheck, Clock, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function CredentialsSection() {
  const { t } = useLanguage();

  return (
    <section id="credentials" className="scroll-mt-20 border-b border-[#1F2937] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <h2 className="section-heading">{t.credentials.heading}</h2>
          <p className="mt-3 body-copy max-w-[65ch]">{t.credentials.subtitle}</p>
        </div>

        {/* Certifications Ledger */}
        <div className="mt-8 sm:mt-10">
          <h3 className="text-base font-bold text-[#F9FAFB]">
            {t.credentials.certificationsHeading}
          </h3>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.credentials.certifications.map((cert) => {
              const isVerified = cert.variant === 'verified';
              return (
                <div
                  key={cert.id}
                  className={`flex flex-col rounded-lg border bg-[#111827] p-5 sm:p-6 hover:bg-[#162032]/70 interactive-surface ${
                    isVerified
                      ? 'border-[#1F2937] hover:border-[#10B981]/50'
                      : 'border-[#1F2937] hover:border-[#38BDF8]/50'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span translate="no" className="font-mono meta-text font-semibold text-[#9CA3AF]">
                      {cert.code}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono meta-text font-medium ${
                        isVerified ? 'text-[#10B981]' : 'text-[#38BDF8]'
                      }`}
                    >
                      {isVerified ? (
                        <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{cert.status}</span>
                    </span>
                  </div>

                  <div className="mt-3 text-base font-bold text-[#F9FAFB]">{cert.name}</div>
                  <p className="mt-2 flex-1 body-copy text-[#D1D5DB]">{cert.detail}</p>

                  <div className="mt-5 pt-4 border-t border-[#1F2937]">
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.credentials.verifyCredential}: ${cert.name}`}
                        className="inline-flex items-center gap-1.5 min-h-[36px] font-mono meta-text font-semibold text-[#10B981] hover:text-[#34D399] interactive-surface"
                      >
                        <span>{t.credentials.verifyCredential}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center min-h-[36px] font-mono meta-text text-[#38BDF8]">
                        <span>{t.credentials.inProgressNote}</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience & Education Timeline */}
        <div className="mt-12 sm:mt-14">
          <h3 className="text-base font-bold text-[#F9FAFB]">{t.credentials.timelineHeading}</h3>

          <div className="mt-4 rounded-lg border border-[#1F2937] bg-[#111827] divide-y divide-[#1F2937]">
            {t.credentials.timeline.map((entry) => (
              <div
                key={`${entry.period}-${entry.organization}-${entry.role}`}
                className="grid grid-cols-1 md:grid-cols-[195px_1fr] gap-3 md:gap-8 p-5 sm:p-6 hover:bg-[#162032]/55 interactive-surface"
              >
                <div className="flex md:flex-col items-baseline md:items-start justify-between gap-2">
                  <span className="font-mono meta-text font-semibold text-[#10B981] tabular-nums">
                    {entry.period}
                  </span>
                  <span className="meta-text text-[#9CA3AF]">{entry.kind}</span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between gap-x-4 gap-y-1">
                    <div className="text-base font-bold text-[#F9FAFB]">{entry.role}</div>
                    <div className="inline-flex items-center gap-1.5 meta-text text-[#9CA3AF] shrink-0">
                      <MapPin className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
                      <span>{entry.location}</span>
                    </div>
                  </div>
                  <div className="mt-0.5 meta-text font-medium text-[#38BDF8]">
                    {entry.organization}
                  </div>
                  <p className="mt-2 body-copy text-[#D1D5DB] max-w-[65ch]">
                    {entry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
