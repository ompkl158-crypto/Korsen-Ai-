import { Monitor } from 'lucide-react';
import { useState } from 'react';
import { CASE_STUDIES } from '../data/agencyData';

type FilterCategory = 'all' | 'software' | 'chatbot' | 'web';

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'software', label: 'AI Software' },
  { id: 'chatbot', label: 'Chatbots' },
  { id: 'web', label: 'Web Platforms' },
];

export function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleStudies =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === activeFilter);

  return (
    <section id="work" className="py-16 md:py-24 border-t border-slate-200 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-slate-500 mb-2">Selected Case Studies</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]">
              Measurable outcomes built for international teams
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto overflow-x-auto max-w-full"
            role="tablist"
            aria-label="Filter case studies"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          {visibleStudies.map((study) => {
            const hasFailed = failedImages[study.id];
            return (
              <article
                key={study.id}
                className="grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                <div className="lg:col-span-5 bg-slate-900 min-h-[240px] lg:min-h-[300px]">
                  {!hasFailed ? (
                    <img
                      src={study.image}
                      alt={study.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [study.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 to-slate-800 text-slate-200">
                      <Monitor className="w-8 h-8 mb-2 text-slate-400" />
                      <p className="text-sm font-medium">{study.title}</p>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                      <span>{study.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.region}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                      {study.title}
                    </h3>

                    <div className="mt-5 py-4 border-y border-slate-200/80">
                      <p className="font-mono text-lg sm:text-xl font-semibold text-[#1D4ED8] tabular-nums">
                        {study.metricValue}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{study.metricContext}</p>
                    </div>

                    <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {study.summary}
                    </p>
                  </div>

                  <p className="mt-6 text-xs font-medium text-slate-500">{study.stack}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
