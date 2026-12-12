import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Database,
  ExternalLink,
  Laptop,
  Maximize2,
  Server,
  Terminal,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const LAB_REPO_URL = 'https://github.com/diegoarivera35/ad-splunk-detection-lab';

export function DetectionLabSection() {
  const { t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  const screenshots = t.lab.screenshots;
  const activeShot = lightboxIndex !== null ? screenshots[lightboxIndex] : null;

  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    triggerBtnRef.current = triggerEl;
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    window.requestAnimationFrame(() => {
      triggerBtnRef.current?.focus();
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % screenshots.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, screenshots.length]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="detection-lab" className="scroll-mt-20 border-b border-[#1F2937] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="section-heading">{t.lab.heading}</h2>
            <p className="mt-3 body-copy max-w-[65ch]">{t.lab.subtitle}</p>
          </div>

          <a
            href={LAB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-auto min-h-[44px] rounded-md border border-[#273449] bg-[#111827] px-4 py-2.5 meta-text font-semibold text-[#F9FAFB] hover:border-[#10B981]/60 hover:bg-[#162032] interactive-surface shrink-0"
          >
            <span>{t.lab.repoCta}</span>
            <ExternalLink className="h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Full-Width Flagship Architectural Surface */}
        <div className="mt-8 sm:mt-10 rounded-lg border border-[#1F2937] bg-[#111827] overflow-hidden">
          {/* Architecture Topology Strip */}
          <div className="border-b border-[#1F2937] bg-[#0B111E] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h3 className="text-base font-semibold text-[#F9FAFB]">{t.lab.architectureTitle}</h3>
              <span className="font-mono meta-text text-[#38BDF8]">
                {t.lab.flowAttackLabel} → {t.lab.flowTelemetryLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.25fr_auto_1fr] items-center gap-3.5 sm:gap-4">
              {/* Node 1: Kali Linux */}
              <div className="rounded-md border border-[#1F2937] bg-[#090D16] p-4 min-w-0">
                <div className="flex items-center gap-2.5 text-[#38BDF8]">
                  <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span translate="no" className="font-mono text-base font-semibold text-[#F9FAFB]">
                    {t.lab.nodes.kali.name}
                  </span>
                </div>
                <div className="mt-1 meta-text text-[#D1D5DB]">{t.lab.nodes.kali.role}</div>
                <div translate="no" className="mt-1.5 font-mono meta-text text-[#9CA3AF] break-words">
                  {t.lab.nodes.kali.meta}
                </div>
              </div>

              {/* Flow Arrow 1 */}
              <div
                className="flex items-center justify-center text-[#38BDF8] rotate-90 lg:rotate-0"
                aria-hidden="true"
              >
                <ArrowRight className="h-5 w-5" />
              </div>

              {/* Node 2 & 3: Active Directory Target Domain */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <div className="rounded-md border border-[#1F2937] bg-[#090D16] p-4 min-w-0">
                  <div className="flex items-center gap-2.5 text-[#10B981]">
                    <Server className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span translate="no" className="font-mono text-base font-semibold text-[#F9FAFB]">
                      {t.lab.nodes.dc01.name}
                    </span>
                  </div>
                  <div className="mt-1 meta-text text-[#D1D5DB]">{t.lab.nodes.dc01.role}</div>
                  <div translate="no" className="mt-1.5 font-mono meta-text text-[#9CA3AF] break-words">
                    {t.lab.nodes.dc01.meta}
                  </div>
                </div>

                <div className="rounded-md border border-[#1F2937] bg-[#090D16] p-4 min-w-0">
                  <div className="flex items-center gap-2.5 text-[#10B981]">
                    <Laptop className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span translate="no" className="font-mono text-base font-semibold text-[#F9FAFB]">
                      {t.lab.nodes.wkstn01.name}
                    </span>
                  </div>
                  <div className="mt-1 meta-text text-[#D1D5DB]">{t.lab.nodes.wkstn01.role}</div>
                  <div translate="no" className="mt-1.5 font-mono meta-text text-[#9CA3AF] break-words">
                    {t.lab.nodes.wkstn01.meta}
                  </div>
                </div>
              </div>

              {/* Flow Arrow 2 */}
              <div
                className="flex items-center justify-center text-[#10B981] rotate-90 lg:rotate-0"
                aria-hidden="true"
              >
                <ArrowRight className="h-5 w-5" />
              </div>

              {/* Node 4: Splunk Enterprise */}
              <div className="rounded-md border border-[#10B981]/40 bg-[#090D16] p-4 min-w-0">
                <div className="flex items-center gap-2.5 text-[#10B981]">
                  <Database className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span translate="no" className="font-mono text-base font-semibold text-[#F9FAFB]">
                    {t.lab.nodes.splunk.name}
                  </span>
                </div>
                <div className="mt-1 meta-text text-[#D1D5DB]">{t.lab.nodes.splunk.role}</div>
                <div className="mt-1.5 font-mono meta-text text-[#10B981] break-words">
                  {t.lab.nodes.splunk.meta}
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Engineering Highlights Ledger */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1F2937] border-b border-[#1F2937]">
            {t.lab.highlights.map((item) => (
              <div key={item.title} className="bg-[#111827] p-5 sm:p-6">
                <div className="font-mono meta-text font-semibold text-[#10B981] tabular-nums">
                  {item.metric}
                </div>
                <h3 className="mt-2 text-base font-semibold text-[#F9FAFB]">{item.title}</h3>
                <p className="mt-2 body-copy text-[#D1D5DB]">{item.description}</p>
              </div>
            ))}
          </div>

          {/* 9-Screenshot Interactive Gallery */}
          <div className="p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
              <h3 className="text-base font-semibold text-[#F9FAFB]">{t.lab.galleryHeading}</h3>
              <p className="meta-text text-[#9CA3AF]">{t.lab.gallerySubtext}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {screenshots.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                  aria-label={`${t.lab.openLightboxLabel}: ${shot.title}`}
                  className="group text-left rounded-md border border-[#1F2937] bg-[#0B111E] hover:border-[#10B981]/55 hover:bg-[#162032]/70 interactive-surface overflow-hidden cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060911] border-b border-[#1F2937]">
                    {!failedImages[shot.id] ? (
                      <img
                        src={shot.url}
                        alt={shot.title}
                        width={1280}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        onError={() => markImageFailed(shot.id)}
                        className="h-full w-full object-cover object-top transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center font-mono meta-text text-[#9CA3AF]">
                        <Terminal className="h-5 w-5 text-[#38BDF8] mb-2" aria-hidden="true" />
                        <span translate="no" className="truncate max-w-full">
                          {shot.filename}
                        </span>
                      </div>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded bg-[#090D16]/85 border border-[#1F2937] text-[#D1D5DB] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 font-mono meta-text">
                      <span className="text-[#38BDF8] truncate">{shot.phase}</span>
                      <span className="text-[#9CA3AF] tabular-nums shrink-0">{shot.step}/09</span>
                    </div>
                    <div className="mt-1 text-base font-semibold text-[#F9FAFB] leading-snug">
                      {shot.title}
                    </div>
                    <p className="mt-1.5 meta-text text-[#9CA3AF] line-clamp-2">{shot.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox Modal */}
      {activeShot && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070D]/92 backdrop-blur-sm p-3 sm:p-6 overscroll-contain"
          onClick={closeLightbox}
        >
          <span className="sr-only" aria-live="polite" role="status">
            {`${activeShot.step} / 09: ${activeShot.title}`}
          </span>
          <div
            className="relative w-full max-w-5xl max-h-[92dvh] flex flex-col rounded-lg border border-[#273449] bg-[#0B111E] overflow-hidden shadow-2xl overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#1F2937] px-4 py-3 sm:px-5 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono meta-text text-[#10B981] tabular-nums shrink-0">
                  {activeShot.step} / 09
                </span>
                <span
                  id="lightbox-title"
                  className="meta-text font-semibold text-[#F9FAFB] truncate"
                >
                  {activeShot.title}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeShot.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] rounded border border-[#273449] bg-[#111827] px-3 py-1.5 meta-text text-[#D1D5DB] hover:border-[#10B981]/60 hover:text-[#F9FAFB] interactive-surface"
                >
                  <span>{t.lab.lightboxOpenRaw}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label={t.lab.lightboxClose}
                  className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#273449] bg-[#111827] text-[#F9FAFB] hover:border-[#10B981]/60 interactive-surface cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Lightbox Image Stage */}
            <div className="relative flex-1 flex items-center justify-center bg-[#060911] min-h-[240px] overflow-hidden p-2 sm:p-4">
              {!failedImages[activeShot.id] ? (
                <img
                  src={activeShot.url}
                  alt={activeShot.title}
                  width={1280}
                  height={800}
                  onError={() => markImageFailed(activeShot.id)}
                  className="max-h-[62dvh] sm:max-h-[68dvh] w-auto max-w-full rounded object-contain"
                />
              ) : (
                <div className="p-8 text-center">
                  <p className="body-copy text-[#9CA3AF]">{t.lab.lightboxImageFallback}</p>
                  <a
                    href={activeShot.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#10B981]/50 px-4 py-2 meta-text font-medium text-[#10B981]"
                  >
                    <span>{t.lab.lightboxOpenRaw}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}

              {/* Desktop / Tablet Side Arrows */}
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + screenshots.length) % screenshots.length)
                }
                aria-label={t.lab.lightboxPrev}
                className="hidden sm:inline-flex absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-md border border-[#273449] bg-[#090D16]/90 text-[#F9FAFB] hover:border-[#10B981] interactive-surface cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % screenshots.length)}
                aria-label={t.lab.lightboxNext}
                className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-md border border-[#273449] bg-[#090D16]/90 text-[#F9FAFB] hover:border-[#10B981] interactive-surface cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Footer Caption + Mobile Prev/Next Bar */}
            <div className="border-t border-[#1F2937] px-4 py-3.5 sm:px-5 flex flex-col gap-3 shrink-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <p className="meta-text text-[#D1D5DB]">{activeShot.caption}</p>
                <span translate="no" className="font-mono meta-text text-[#38BDF8] shrink-0">
                  {activeShot.filename}
                </span>
              </div>

              <div className="flex sm:hidden items-center justify-between gap-2 pt-1 border-t border-[#1F2937]">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + screenshots.length) % screenshots.length)
                  }
                  aria-label={t.lab.lightboxPrev}
                  className="inline-flex items-center gap-1.5 min-h-[40px] rounded border border-[#273449] bg-[#111827] px-3 py-1.5 meta-text font-medium text-[#F9FAFB] interactive-surface cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{t.lab.lightboxPrev}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % screenshots.length)}
                  aria-label={t.lab.lightboxNext}
                  className="inline-flex items-center gap-1.5 min-h-[40px] rounded border border-[#273449] bg-[#111827] px-3 py-1.5 meta-text font-medium text-[#F9FAFB] interactive-surface cursor-pointer"
                >
                  <span>{t.lab.lightboxNext}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
