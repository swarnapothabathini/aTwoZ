import React, { useState } from 'react';
import { CodeBlock } from './CodeBlock';
import type { ApproachDetail, CodeLanguage } from '../../types/dsa';

const LANGS: Array<{ id: CodeLanguage; label: string }> = [
  { id: 'cpp', label: 'C++' },
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
];

interface MultiLangCodeTabsProps {
  approach: ApproachDetail;
  titlePrefix: string;
  fileSlug: string;
}

export const MultiLangCodeTabs: React.FC<MultiLangCodeTabsProps> = ({
  approach,
  titlePrefix,
  fileSlug,
}) => {
  const [lang, setLang] = useState<CodeLanguage>('cpp');

  const getCodeForLang = (l: CodeLanguage): string | undefined => {
    if (l === 'cpp') return approach.codeByLang?.cpp || approach.cppCode;
    return approach.codeByLang?.[l];
  };

  const activeCode = getCodeForLang(lang);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-1.5">
        {LANGS.map((l) => {
          const available = Boolean(getCodeForLang(l.id));
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => setLang(l.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                lang === l.id
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <span>{l.label}</span>
              {!available && (
                <span className="rounded bg-amber-100 px-1 text-[9px] text-amber-800 dark:bg-amber-900/50 dark:text-amber-300">
                  Soon
                </span>
              )}
            </button>
          );
        })}
      </div>

      {activeCode ? (
        <CodeBlock
          code={activeCode}
          language={lang}
          title={`${titlePrefix} — ${LANGS.find((x) => x.id === lang)?.label}`}
          fileName={`${fileSlug}-${lang}`}
        />
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
          {LANGS.find((x) => x.id === lang)?.label} implementation for this approach is currently queued for verification. Switch to an available language tab above.
        </div>
      )}
    </div>
  );
};
