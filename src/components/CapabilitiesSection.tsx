import { ArrowUpRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { CAPABILITIES } from '../data/agencyData';

interface CapabilitiesSectionProps {
  onSelectCapability: (serviceName: string) => void;
}

const CAPABILITY_TO_SERVICE: Record<string, string> = {
  'ai-software': 'Custom AI Software',
  'ai-chatbots': '24/7 AI Chatbot & Agent',
  'ai-websites': 'High-Converting Brand Website',
  'ai-automation': 'Full AI Automation',
};

export function CapabilitiesSection({ onSelectCapability }: CapabilitiesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="capabilities" className="py-16 md:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-slate-500 mb-2">Core Capabilities</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]">
            Full-cycle AI engineering and brand design under one roof
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Whether you need a customer-facing AI chatbot, bespoke internal software, or a flagship
            website, every build is engineered for speed, reliability, and measurable sales impact.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap) => {
            const hasImage = Boolean(cap.image) && !failedImages[cap.id];
            return (
              <article
                key={cap.id}
                className={`${cap.spanClass} flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFAFA] overflow-hidden`}
              >
                <div className="p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-bold tracking-tight text-slate-950">
                      <span className="text-[#1D4ED8] font-mono text-base mr-2 tabular-nums">
                        {cap.number}
                      </span>
                      {cap.title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-xs font-medium text-slate-500">{cap.subtitle}</p>
                  <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {cap.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                    {cap.deliverables.map((deliv, idx) => (
                      <span key={deliv} className="inline-flex items-center gap-3">
                        <span>{deliv}</span>
                        {idx < cap.deliverables.length - 1 && (
                          <span aria-hidden="true" className="text-slate-300">
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {cap.image && (
                  <div className="px-6 sm:px-8">
                    <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
                      {hasImage ? (
                        <img
                          src={cap.image}
                          alt={cap.imageAlt || cap.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [cap.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 to-slate-800 text-slate-200">
                          <Layers className="w-7 h-7 mb-2 text-slate-400" />
                          <span className="text-sm font-medium">{cap.title}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="px-6 sm:px-8 py-5 mt-2 flex items-center justify-between border-t border-slate-200/60 bg-white">
                  <span className="text-xs text-slate-500">Custom scoped delivery</span>
                  <button
                    type="button"
                    onClick={() => onSelectCapability(CAPABILITY_TO_SERVICE[cap.id])}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm px-1 py-1"
                  >
                    <span>Order This Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
