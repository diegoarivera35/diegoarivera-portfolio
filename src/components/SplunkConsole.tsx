import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Check, Copy, ShieldAlert, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SPL_COMMANDS = new Set([
  'search',
  'eval',
  'stats',
  'where',
  'bin',
  'sort',
  'rex',
  'table',
  'by',
  'as',
  'OR',
  'AND',
  'dc',
  'count',
  'earliest',
  'latest',
  'values',
]);

function highlightSplLine(line: string): ReactNode[] {
  const tokenRegex =
    /("[^"]*"|\b[A-Za-z_][A-Za-z0-9_]*=|\||\b(?:search|eval|stats|where|bin|sort|rex|table|by|as|OR|AND|dc|count|earliest|latest|values)\b|\b0x[0-9a-fA-F]+\b|>=|<=)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token === '|') {
      nodes.push(
        <span key={keyIdx++} className="text-[#94A3B8] font-semibold">
          {token}
        </span>
      );
    } else if (token.startsWith('"')) {
      nodes.push(
        <span key={keyIdx++} className="text-[#FDE68A]">
          {token}
        </span>
      );
    } else if (token.endsWith('=')) {
      nodes.push(
        <span key={keyIdx++} className="text-[#10B981]">
          {token}
        </span>
      );
    } else if (SPL_COMMANDS.has(token)) {
      nodes.push(
        <span key={keyIdx++} className="text-[#38BDF8] font-medium">
          {token}
        </span>
      );
    } else {
      nodes.push(
        <span key={keyIdx++} className="text-[#34D399]">
          {token}
        </span>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes;
}

export function SplunkConsole() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabs = t.console.tabs;
  const activeTab = tabs[activeIndex] ?? tabs[0];
  const splLines = activeTab.spl.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.spl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = activeTab.spl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = tabs.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIndex(nextIdx);
      setCopied(false);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="rounded-lg border border-[#1F2937] bg-[#111827] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)] overflow-hidden">
      {/* Console Titlebar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F2937] bg-[#0C1220] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3 min-w-0">
          <Terminal className="h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
          <span className="font-mono meta-text font-medium text-[#F9FAFB] truncate">
            {t.console.windowTitle}
          </span>
          <span className="hidden sm:inline text-[#374151]" aria-hidden="true">
            /
          </span>
          <span
            translate="no"
            className="hidden sm:inline font-mono meta-text text-[#9CA3AF] truncate"
          >
            {t.console.searchScope}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="sr-only" aria-live="polite" role="status">
            {copied ? t.console.copiedAnnouncement : ''}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-2 min-h-[36px] rounded-md border px-3 py-1.5 font-mono meta-text font-medium interactive-surface cursor-pointer ${
              copied
                ? 'border-[#10B981] bg-[#10B981]/15 text-[#34D399]'
                : 'border-[#273449] bg-[#111827] text-[#D1D5DB] hover:border-[#10B981]/60 hover:text-[#F9FAFB]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                <span>{t.console.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
                <span>{t.console.copySpl}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Connected 3-Tab Detection Selector */}
      <div
        role="tablist"
        aria-label={t.console.tablistAria}
        className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#1F2937] border-b border-[#1F2937]"
      >
        {tabs.map((tab, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              tabIndex={isActive ? 0 : -1}
              aria-selected={isActive}
              aria-controls={`spl-panel-${tab.id}`}
              id={`spl-tab-${tab.id}`}
              onClick={() => {
                setActiveIndex(idx);
                setCopied(false);
              }}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`relative flex items-center justify-between gap-2 min-h-[44px] px-4 py-3 text-left font-mono meta-text interactive-surface cursor-pointer ${
                isActive
                  ? 'bg-[#111827] text-[#F9FAFB] font-semibold'
                  : 'bg-[#0B101C] text-[#9CA3AF] hover:bg-[#111827]/70 hover:text-[#E5E7EB]'
              }`}
            >
              <span className="truncate min-w-0">{tab.label}</span>
              <span
                className={`h-2 w-2 rounded-full shrink-0 ${
                  isActive ? 'bg-[#10B981]' : 'bg-[#374151]'
                }`}
                aria-hidden="true"
              />
              {isActive && (
                <span
                  className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#10B981]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Detection Panel */}
      <div
        role="tabpanel"
        id={`spl-panel-${activeTab.id}`}
        aria-labelledby={`spl-tab-${activeTab.id}`}
      >
        {/* Structured Telemetry Metadata Row (gap-px hairline grid avoids misaligned divide borders) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#1F2937] border-b border-[#1F2937]">
          <div className="bg-[#0F1624] px-4 py-3 min-w-0">
            <div className="meta-text text-[#9CA3AF]">{t.console.tacticLabel}</div>
            <div className="meta-text font-medium text-[#38BDF8] mt-0.5 truncate">
              {activeTab.tactic}
            </div>
          </div>
          <div className="bg-[#0F1624] px-4 py-3 min-w-0">
            <div className="meta-text text-[#9CA3AF]">{t.console.eventIdLabel}</div>
            <div
              translate="no"
              className="font-mono meta-text font-medium text-[#10B981] mt-0.5 truncate"
            >
              {activeTab.eventCode}
            </div>
          </div>
          <div className="bg-[#0F1624] px-4 py-3 min-w-0">
            <div className="meta-text text-[#9CA3AF]">{t.console.hostLabel}</div>
            <div
              translate="no"
              className="font-mono meta-text font-medium text-[#F9FAFB] mt-0.5 truncate"
            >
              {activeTab.targetHost}
            </div>
          </div>
          <div className="bg-[#0F1624] px-4 py-3 min-w-0">
            <div className="meta-text text-[#9CA3AF]">{t.console.dataSourceLabel}</div>
            <div translate="no" className="font-mono meta-text text-[#D1D5DB] mt-0.5 truncate">
              {activeTab.dataSource}
            </div>
          </div>
        </div>

        {/* Recessed SPL Code Well */}
        <div
          translate="no"
          className="bg-[#060911] px-4 py-4 sm:px-5 sm:py-5 overflow-x-auto code-scroll border-b border-[#1F2937]"
        >
          <pre className="font-mono meta-text leading-relaxed text-[#E5E7EB]">
            <code>
              {splLines.map((line, i) => (
                <div key={i} className="flex gap-4">
                  <span
                    className="select-none w-5 text-right text-[#64748B] tabular-nums shrink-0"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="whitespace-pre">{highlightSplLine(line)}</span>
                </div>
              ))}
            </code>
          </pre>
        </div>

        {/* Simulated Alert Output Table */}
        <div className="bg-[#0D1422] px-4 py-4 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <ShieldAlert className="h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
              <span className="meta-text font-semibold text-[#F9FAFB]">
                {activeTab.alertTitle}
              </span>
            </div>
            <span className="font-mono meta-text font-semibold text-[#10B981]">
              {t.console.alertOutputLabel}: {activeTab.alertSeverity}
            </span>
          </div>

          <p className="meta-text text-[#D1D5DB] mb-3.5 max-w-[78ch]">{activeTab.summary}</p>

          <div className="overflow-x-auto rounded border border-[#1F2937] bg-[#060911] code-scroll">
            <table className="w-full text-left border-collapse font-mono meta-text tabular-nums">
              <caption className="sr-only">{t.console.tableCaption}</caption>
              <thead>
                <tr className="border-b border-[#1F2937] bg-[#0C1220] text-[#9CA3AF]">
                  {activeTab.outputColumns.map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="px-3.5 py-2 font-medium whitespace-nowrap"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeTab.outputRows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="text-[#E5E7EB]">
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className={`px-3.5 py-2.5 whitespace-nowrap ${
                          cellIndex === 0
                            ? 'text-[#38BDF8] font-medium'
                            : cellIndex === 1
                              ? 'text-[#10B981] font-medium'
                              : 'text-[#D1D5DB]'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
