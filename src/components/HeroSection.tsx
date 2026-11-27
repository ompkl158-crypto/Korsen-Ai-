import { ArrowRight, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { CONTACT_INFO, FOUNDER_IMAGE, HERO_METRICS } from '../data/agencyData';

interface HeroSectionProps {
  onStartOrder: () => void;
}

export function HeroSection({ onStartOrder }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="founder" className="pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium tracking-normal mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>AI Engineering Studio</span>
                <span aria-hidden="true">·</span>
                <span>Global Remote Delivery</span>
                <span aria-hidden="true">·</span>
                <span>Led by {CONTACT_INFO.founderName}</span>
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-slate-950 [text-wrap:balance]">
                Custom AI software, autonomous chatbots, and web platforms built to convert.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                We design and engineer complete AI applications, 24/7 customer support and sales agents,
                and international-grade websites—handled end to end from architecture to live deployment.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartOrder}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <span>Start Your Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#work"
                className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-semibold text-slate-800 hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-md"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
              {!imageError ? (
                <img
                  src={FOUNDER_IMAGE}
                  alt={`${CONTACT_INFO.founderName}, ${CONTACT_INFO.founderTitle} at ${CONTACT_INFO.brandName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white">
                  <UserCheck className="w-10 h-10 text-slate-300 mb-3" />
                  <p className="font-display text-lg font-semibold">{CONTACT_INFO.founderName}</p>
                  <p className="text-sm text-slate-400 mt-1">{CONTACT_INFO.founderTitle}</p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6 pt-16">
                <p className="font-display text-lg font-semibold text-white tracking-tight">
                  {CONTACT_INFO.founderName}
                </p>
                <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                  {CONTACT_INFO.founderTitle} · {CONTACT_INFO.brandName}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 bg-white rounded-xl border">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="p-5 sm:p-6">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums tracking-tight">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-snug">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
