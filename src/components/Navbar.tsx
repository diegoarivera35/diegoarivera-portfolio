import { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const GITHUB_URL = 'https://github.com/diegoarivera35';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#detection-lab', label: t.nav.detectionLab },
    { href: '#projects', label: t.nav.projects },
    { href: '#stack', label: t.nav.techStack },
    { href: '#credentials', label: t.nav.credentials },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#090D16]/94 backdrop-blur-md border-b border-[#1F2937]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          translate="no"
          className="flex items-center gap-2.5 text-[1.0625rem] font-extrabold tracking-[-0.02em] text-[#F9FAFB] hover:text-white interactive-surface shrink-0"
        >
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#10B981] ring-4 ring-[#10B981]/15 shrink-0"
            aria-hidden="true"
          />
          <span>DIEGO RIVERA</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="meta-text font-medium text-[#9CA3AF] hover:text-[#F9FAFB] interactive-surface whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.githubAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#1F2937] bg-[#111827]/75 text-[#D1D5DB] hover:border-[#10B981]/60 hover:text-[#F9FAFB] interactive-surface"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <div
            role="group"
            aria-label={t.nav.languageAria}
            className="inline-flex items-center rounded-md border border-[#1F2937] bg-[#111827]/90 p-0.5 font-mono meta-text focus-within:border-[#10B981]/60"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[34px] px-2.5 py-1 rounded-[4px] font-medium interactive-surface cursor-pointer ${
                language === 'en'
                  ? 'bg-[#10B981] text-[#04120C] font-semibold'
                  : 'text-[#9CA3AF] hover:text-[#F9FAFB]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('es')}
              aria-pressed={language === 'es'}
              className={`min-h-[34px] px-2.5 py-1 rounded-[4px] font-medium interactive-surface cursor-pointer ${
                language === 'es'
                  ? 'bg-[#10B981] text-[#04120C] font-semibold'
                  : 'text-[#9CA3AF] hover:text-[#F9FAFB]'
              }`}
            >
              ES
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? t.nav.menuCloseAria : t.nav.menuOpenAria}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[#1F2937] bg-[#111827] text-[#F9FAFB] hover:border-[#10B981]/60 interactive-surface cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="lg:hidden border-t border-[#1F2937] bg-[#090D16] px-5 py-3 overscroll-contain max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <ul className="flex flex-col divide-y divide-[#1F2937]">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 text-base font-medium text-[#D1D5DB] hover:text-[#10B981] interactive-surface"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
