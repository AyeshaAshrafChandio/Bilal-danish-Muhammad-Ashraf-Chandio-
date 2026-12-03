import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

type SkillFilter = 'all' | 'ai' | 'backend' | 'frontend';

const FILTER_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Domains (10)' },
  { id: 'ai', label: 'AI, LLMs & Agents' },
  { id: 'backend', label: 'Backend, Data & Cloud' },
  { id: 'frontend', label: 'Languages, Frontend & Tools' },
];

const CATEGORY_THEMES: Record<
  string,
  { card: string; divider: string; index: string; accent: string }
> = {
  'ai-llms': {
    card: 'border-purple-200/90 bg-gradient-to-b from-purple-50/80 to-white',
    divider: 'border-purple-100',
    index: 'text-purple-700',
    accent: 'text-purple-950',
  },
  'ai-agents': {
    card: 'border-violet-200/90 bg-gradient-to-b from-violet-50/80 to-white',
    divider: 'border-violet-100',
    index: 'text-violet-700',
    accent: 'text-violet-950',
  },
  'ai-engineering': {
    card: 'border-fuchsia-200/90 bg-gradient-to-b from-fuchsia-50/70 to-white',
    divider: 'border-fuchsia-100',
    index: 'text-fuchsia-700',
    accent: 'text-fuchsia-950',
  },
  'rag-vectors': {
    card: 'border-indigo-200/90 bg-gradient-to-b from-indigo-50/80 to-white',
    divider: 'border-indigo-100',
    index: 'text-indigo-700',
    accent: 'text-indigo-950',
  },
  languages: {
    card: 'border-purple-200/90 bg-gradient-to-b from-purple-50/70 to-white',
    divider: 'border-purple-100',
    index: 'text-purple-700',
    accent: 'text-purple-950',
  },
  backend: {
    card: 'border-violet-200/90 bg-gradient-to-b from-violet-50/80 to-white',
    divider: 'border-violet-100',
    index: 'text-violet-700',
    accent: 'text-violet-950',
  },
  frontend: {
    card: 'border-indigo-200/90 bg-gradient-to-b from-indigo-50/75 to-white',
    divider: 'border-indigo-100',
    index: 'text-indigo-700',
    accent: 'text-indigo-950',
  },
  databases: {
    card: 'border-fuchsia-200/90 bg-gradient-to-b from-fuchsia-50/70 to-white',
    divider: 'border-fuchsia-100',
    index: 'text-fuchsia-700',
    accent: 'text-fuchsia-950',
  },
  'cloud-devops': {
    card: 'border-purple-200/90 bg-gradient-to-b from-purple-50/80 to-white',
    divider: 'border-purple-100',
    index: 'text-purple-700',
    accent: 'text-purple-950',
  },
  tools: {
    card: 'border-violet-200/90 bg-gradient-to-b from-violet-50/75 to-white',
    divider: 'border-violet-100',
    index: 'text-violet-700',
    accent: 'text-violet-950',
  },
};

export function SkillsMatrix() {
  const [activeGroup, setActiveGroup] = useState<SkillFilter>('all');

  const visibleCategories =
    activeGroup === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === activeGroup);

  return (
    <section
      id="skills"
      className="border-b border-purple-100 bg-gradient-to-b from-[#FAF5FF] via-[#F5F3FF]/60 to-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-purple-100 pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#7C3AED]">
              03. Technical Capabilities
            </p>
            <h2
              className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Technical Skills &amp; Architecture Stack
            </h2>
          </div>

          {/* Responsive interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter technical skills by domain"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-purple-200/80 bg-white p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(tab.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED] ${
                    active
                      ? 'bg-gradient-to-r from-[#6D28D9] to-[#9333EA] text-white'
                      : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Purple-harmonized architectural skill grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visibleCategories.map((category, index) => {
            const theme = CATEGORY_THEMES[category.id] || CATEGORY_THEMES['ai-llms'];
            return (
              <div
                key={category.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 shadow-xs transition-shadow duration-150 hover:shadow-md ${theme.card}`}
              >
                <div>
                  <div
                    className={`flex items-baseline justify-between gap-4 border-b pb-3 ${theme.divider}`}
                  >
                    <h3 className={`font-display text-lg font-bold ${theme.accent}`}>
                      {category.title}
                    </h3>
                    <span className={`font-mono-tabular text-xs font-semibold ${theme.index}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between border-b border-purple-100/60 py-1.5 last:border-b-0"
                      >
                        <span className="font-medium text-slate-900">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
