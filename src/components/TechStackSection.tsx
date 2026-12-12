import { Cloud, Code2, ShieldAlert, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { TechStackColumn } from '../data/translations';

const COLUMN_ICONS: Record<TechStackColumn['id'], typeof Terminal> = {
  siem: Terminal,
  lab: ShieldAlert,
  cloud: Cloud,
  fullstack: Code2,
};

export function TechStackSection() {
  const { t } = useLanguage();

  return (
    <section id="stack" className="scroll-mt-20 border-b border-[#1F2937] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <h2 className="section-heading">{t.stack.heading}</h2>
          <p className="mt-3 body-copy max-w-[65ch]">{t.stack.subtitle}</p>
        </div>

        {/* Hairline gap-px architectural grid prevents double borders at 1/2/4 columns */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1F2937] rounded-lg border border-[#1F2937] overflow-hidden">
          {t.stack.columns.map((column) => {
            const Icon = COLUMN_ICONS[column.id];
            const accentColor =
              column.id === 'siem' || column.id === 'fullstack'
                ? 'text-[#10B981]'
                : 'text-[#38BDF8]';

            return (
              <div
                key={column.id}
                className="bg-[#111827] p-5 sm:p-6 hover:bg-[#162032]/85 interactive-surface min-w-0"
              >
                <div className="flex items-center gap-2.5 pb-4 border-b border-[#1F2937]">
                  <Icon className={`h-4 w-4 shrink-0 ${accentColor}`} aria-hidden="true" />
                  <h3 className="text-base font-bold text-[#F9FAFB]">{column.title}</h3>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {column.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 body-copy text-[#D1D5DB]"
                    >
                      <span
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#4B5563] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="break-words min-w-0">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
