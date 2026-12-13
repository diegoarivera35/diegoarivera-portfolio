import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const EMAIL = 'diegoarivera35@gmail.com';
const WHATSAPP_DISPLAY = '+1 (437) 553-4536';
const GITHUB_URL = 'https://github.com/diegoarivera35';

export function ContactFooter() {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 pt-16 pb-[max(3rem,env(safe-area-inset-bottom))] sm:pt-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.15fr] gap-8 sm:gap-10 lg:gap-12 items-start">
          <div>
            <h2 className="section-heading">{t.contact.heading}</h2>
            <p className="mt-3 body-copy max-w-[54ch]">{t.contact.subtitle}</p>

            <div className="mt-7">
              <div className="meta-text font-medium text-[#9CA3AF]">
                {t.contact.resumeHeading}
              </div>
              <div className="mt-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                <a
                  href="/resumes/Diego_Rivera_Resume_EN.pdf"
                  download="Diego_Rivera_Resume_EN.pdf"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] rounded-md border border-[#273449] bg-[#111827] px-4 py-2.5 meta-text font-semibold text-[#F9FAFB] hover:border-[#10B981]/60 hover:bg-[#162032] interactive-surface"
                >
                  <FileDown className="h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
                  <span>{t.contact.resumeEnBtn}</span>
                </a>
                <a
                  href="/resumes/Diego_Rivera_Curriculum_ES.pdf"
                  download="Diego_Rivera_Curriculum_ES.pdf"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] rounded-md border border-[#273449] bg-[#111827] px-4 py-2.5 meta-text font-semibold text-[#F9FAFB] hover:border-[#38BDF8]/60 hover:bg-[#162032] interactive-surface"
                >
                  <FileDown className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                  <span>{t.contact.resumeEsBtn}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Direct Contact Ledger — Uniform 4-Row Panel (Zero Nested Cards) */}
          <div className="rounded-xl border border-[#1F2937] bg-[#0C1220] divide-y divide-[#1F2937]">
            {/* Row 1: Location */}
            <div className="px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2.5 text-[#9CA3AF] shrink-0">
                <MapPin className="h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
                <span className="meta-text">{t.contact.locationLabel}</span>
              </div>
              <div className="sm:text-right">
                <div className="meta-text font-medium text-[#F9FAFB]">
                  {t.contact.locationValue}
                </div>
                <div className="meta-text text-[#9CA3AF] mt-0.5">{t.contact.locationNote}</div>
              </div>
            </div>

            {/* Row 2: Email */}
            <div className="px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${EMAIL}`}
                  translate="no"
                  className="font-mono meta-text font-medium text-[#F9FAFB] hover:text-[#10B981] interactive-surface truncate"
                >
                  {EMAIL}
                </a>
              </div>

              <div className="flex items-center shrink-0">
                <span className="sr-only" aria-live="polite" role="status">
                  {copiedEmail ? t.contact.copiedEmailAnnouncement : ''}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border text-xs font-mono font-medium whitespace-nowrap interactive-surface cursor-pointer ${
                    copiedEmail
                      ? 'border-[#10B981] bg-[#10B981]/15 text-[#34D399]'
                      : 'border-[#273449] bg-[#111827] text-[#D1D5DB] hover:border-[#10B981]/60 hover:text-[#F9FAFB]'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                      <span>{t.contact.copiedEmail}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Row 3: WhatsApp */}
            <div className="px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <MessageCircle className="h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
                <span
                  translate="no"
                  className="font-mono meta-text font-medium text-[#F9FAFB] tabular-nums"
                >
                  {WHATSAPP_DISPLAY}
                </span>
                <span className="whitespace-nowrap rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 text-xs font-mono text-[#10B981]">
                  {t.contact.whatsappBadge}
                </span>
              </div>

              <a
                href={t.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.contact.whatsappCta} (${WHATSAPP_DISPLAY} - ${t.contact.whatsappBadge})`}
                className="inline-flex items-center self-start sm:self-auto gap-1.5 h-9 px-3.5 rounded-md border border-[#10B981]/40 bg-[#10B981]/10 text-xs font-mono font-medium text-[#10B981] hover:bg-[#10B981]/20 whitespace-nowrap interactive-surface shrink-0"
              >
                <span>{t.contact.whatsappCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Row 4: GitHub */}
            <div className="px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2.5 text-[#9CA3AF] shrink-0">
                <Github className="h-4 w-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <span className="meta-text">{t.contact.githubLabel}</span>
              </div>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                translate="no"
                className="font-mono meta-text font-medium text-[#38BDF8] hover:text-[#7DD3FC] interactive-surface break-all sm:break-normal"
              >
                github.com/diegoarivera35
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-14 sm:mt-16 pt-6 border-t border-[#1F2937] flex flex-col sm:flex-row items-center justify-between gap-3 meta-text text-[#9CA3AF]">
          <span>{t.contact.footerCopyright}</span>
          <span translate="no" className="font-mono text-[#9CA3AF]">
            diegoarivera.com
          </span>
        </div>
      </div>
    </footer>
  );
}
