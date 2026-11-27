import { ArrowRight, BookOpen, Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ArticleItem, ARTICLES } from '../data/agencyData';

interface ArticlesSectionProps {
  onOrderFromArticle: (serviceName: string) => void;
}

export function ArticlesSection({ onOrderFromArticle }: ArticlesSectionProps) {
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    if (activeArticle) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArticle]);

  return (
    <section id="articles" className="py-16 md:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500 mb-2">Editorial Insights</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]">
              How we architect, price, and deliver production AI systems
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Practical briefings from Muhammad Ibrahim on custom AI software, autonomous sales
              agents, brand positioning, and how project pricing scales with scope.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((article) => {
            const hasFailed = failedImages[article.id];
            return (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFAFA] overflow-hidden"
              >
                <div>
                  <div className="aspect-[4/3] w-full bg-slate-900 overflow-hidden border-b border-slate-200">
                    {!hasFailed ? (
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [article.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 to-slate-800 text-slate-200">
                        <BookOpen className="w-7 h-7 mb-2 text-slate-400" />
                        <span className="text-sm font-medium">{article.category}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg sm:text-xl font-bold tracking-tight text-slate-950 leading-snug">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-200/80 bg-white flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 truncate">By {article.author}</span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm px-1 py-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-dialog-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-white border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-800">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>By {activeArticle.author}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <h3
                id="article-dialog-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 leading-tight [text-wrap:balance]"
              >
                {activeArticle.title}
              </h3>

              <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-5">
                {activeArticle.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h4 className="font-display text-lg font-bold text-slate-950">
                      {sec.heading}
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#FAFAFA] p-5 sm:p-6 space-y-3">
                <p className="text-xs font-semibold text-slate-900">Key Deliverables & Value</p>
                <ul className="space-y-2">
                  {activeArticle.takeaways.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-3 border-t border-slate-200 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">Pricing Approach:</span>{' '}
                  {activeArticle.pricingNote}
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200">
                <p className="text-xs sm:text-sm text-slate-600">
                  Ready to implement{' '}
                  <span className="font-semibold text-slate-900">
                    {activeArticle.linkedService}
                  </span>{' '}
                  for your company?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const targetService = activeArticle.linkedService;
                    setActiveArticle(null);
                    onOrderFromArticle(targetService);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <span>Order This Solution</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
