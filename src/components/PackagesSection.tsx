import { Check, ArrowRight } from 'lucide-react';
import { CurrencyCode, PACKAGES, PackageTier } from '../data/agencyData';

interface PackagesSectionProps {
  selectedPackageId: string;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onSelectPackage: (pkg: PackageTier, currency: CurrencyCode) => void;
}

const CURRENCIES: CurrencyCode[] = ['USD', 'GBP', 'EUR', 'PKR'];

export function PackagesSection({
  selectedPackageId,
  currency,
  onChangeCurrency,
  onSelectPackage,
}: PackagesSectionProps) {

  return (
    <section id="packages" className="py-16 md:py-24 border-t border-slate-200 bg-[#0B0F17] text-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-slate-400 mb-2">Transparent Packages</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Fixed-scope builds with clear international pricing
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Every project is quoted transparently according to your required features,
              integrations, and business scale. Select your currency below to pre-fill your order.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg self-start md:self-auto"
            role="group"
            aria-label="Select pricing currency"
          >
            {CURRENCIES.map((code) => {
              const isActive = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeCurrency(code)}
                  className={`px-3.5 py-2 text-xs font-mono font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    isActive
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-xl p-6 sm:p-8 border transition-colors duration-150 ${
                  pkg.recommended
                    ? 'bg-[#111827] border-[#3B82F6]/60'
                    : 'bg-[#0F1521] border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                    <span>{pkg.timeline}</span>
                    {pkg.recommended && (
                      <span className="font-medium text-[#60A5FA]">Most Ordered</span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-white tracking-tight">
                    {pkg.name}
                  </h3>

                  <div className="mt-5 pb-5 border-b border-slate-800">
                    <span className="font-mono text-3xl sm:text-4xl font-semibold text-white tabular-nums tracking-tight">
                      {pkg.prices[currency]}
                    </span>
                    <span className="ml-2 text-xs text-slate-400">{currency} starting scope</span>
                  </div>

                  <p className="mt-5 text-sm text-slate-300 leading-relaxed">{pkg.summary}</p>

                  <ul className="mt-6 space-y-3" aria-label={`${pkg.name} deliverables`}>
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <Check className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg, currency)}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    pkg.recommended || isSelected
                      ? 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-white'
                  }`}
                >
                  <span>{isSelected ? 'Selected in Order Form' : 'Select & Order Now'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
