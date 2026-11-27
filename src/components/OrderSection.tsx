import { AlertCircle, CheckCircle2, Mail, MessageSquare, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  CONTACT_INFO,
  CurrencyCode,
  PACKAGES,
  SERVICE_OPTIONS,
  TESTIMONIALS,
} from '../data/agencyData';

interface OrderSectionProps {
  selectedServices: string[];
  onToggleService: (service: string) => void;
  selectedPackageId: string;
  onChangePackageId: (id: string) => void;
  currency: CurrencyCode;
}

interface FormErrors {
  name?: string;
  contact?: string;
  services?: string;
  brief?: string;
}

export function OrderSection({
  selectedServices,
  onToggleService,
  selectedPackageId,
  onChangePackageId,
  currency,
}: OrderSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [companyCountry, setCompanyCountry] = useState('');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activePackage =
    PACKAGES.find((p) => p.id === selectedPackageId) ?? PACKAGES[1];

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (minimum 2 characters).';
    }
    const cleanContact = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const isPhone = /^[+\d][\d\s()-]{6,}$/.test(cleanContact);
    if (!isEmail && !isPhone) {
      nextErrors.contact = 'Enter a valid email address or WhatsApp/phone number.';
    }
    if (selectedServices.length === 0) {
      nextErrors.services = 'Select at least one service to include in your order.';
    }
    if (brief.trim().length < 15) {
      nextErrors.brief = 'Add a short project summary (at least 15 characters) so we can scope accurately.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildOrderSummaryText = (refCode: string) => {
    return [
      `New Project Order (${refCode}) — ${CONTACT_INFO.brandName}`,
      `Client: ${name.trim()}`,
      `Contact: ${contact.trim()}`,
      companyCountry.trim() ? `Company / Country: ${companyCountry.trim()}` : null,
      `Selected Package: ${activePackage.name} (${activePackage.prices[currency]})`,
      `Services: ${selectedServices.join(', ')}`,
      `Project Brief: ${brief.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refNumber = `KRS-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(refNumber);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setContact('');
    setCompanyCountry('');
    setBrief('');
    setErrors({});
  };

  const whatsappUrl = submittedRef
    ? `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
        buildOrderSummaryText(submittedRef)
      )}`
    : `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
        `Hello ${CONTACT_INFO.founderName}, I would like to order an AI / Web project with ${CONTACT_INFO.brandName}.`
      )}`;

  const mailtoUrl = submittedRef
    ? `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        `Project Order ${submittedRef} — ${name.trim()}`
      )}&body=${encodeURIComponent(buildOrderSummaryText(submittedRef))}`
    : `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        `New Project Inquiry — ${CONTACT_INFO.brandName}`
      )}`;

  return (
    <section id="order" className="py-16 md:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">Start Your Build</p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]">
                Place your project order in two minutes
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Every inquiry goes directly to {CONTACT_INFO.founderName}. Within 24 hours you receive
                a clear technical roadmap, fixed delivery timeline, and kickoff milestone.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#1D4ED8] mt-1 tabular-nums">
                  01.
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-950">Submit Scope Brief</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Choose your AI software, chatbot, or website requirements.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#1D4ED8] mt-1 tabular-nums">
                  02.
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-950">
                    Receive Architecture Plan (Within 24h)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Direct review on WhatsApp or email with exact milestones.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#1D4ED8] mt-1 tabular-nums">
                  03.
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-950">Build, Test & Launch</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Weekly live staging previews until final deployment.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-5">
              <p className="text-xs font-medium text-slate-500">Client Endorsements</p>
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.id}
                  className="p-5 rounded-xl border border-slate-200 bg-[#FAFAFA]"
                >
                  <p className="text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
                  <footer className="mt-3 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{t.name}</span>
                    <span aria-hidden="true"> · </span>
                    <span>
                      {t.role}, {t.organization}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-[#FAFAFA] p-6 sm:p-8 lg:p-10">
              {submittedRef ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-mono font-medium text-slate-500 tabular-nums">
                        Order Reference: {submittedRef}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 mt-1">
                        Your project brief is ready for kickoff
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Send your prepared order brief directly to {CONTACT_INFO.founderName} on
                        WhatsApp or Email right now for an immediate response and kickoff slot.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-white p-5 text-sm space-y-2">
                    <p className="text-slate-600">
                      <span className="font-semibold text-slate-950">Package:</span>{' '}
                      {activePackage.name} ({activePackage.prices[currency]})
                    </p>
                    <p className="text-slate-600">
                      <span className="font-semibold text-slate-950">Services:</span>{' '}
                      {selectedServices.join(', ')}
                    </p>
                    <p className="text-slate-600">
                      <span className="font-semibold text-slate-950">Client:</span> {name} ·{' '}
                      {contact}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
                  >
                    Submit another project brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-950 mb-2.5">
                      1. Services Required
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SERVICE_OPTIONS.map((service) => {
                        const checked = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => onToggleService(service)}
                            aria-pressed={checked}
                            className={`px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                              checked
                                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-700" role="alert">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.services}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="package-select"
                      className="block text-sm font-semibold text-slate-950 mb-2"
                    >
                      2. Target Package & Scope
                    </label>
                    <select
                      id="package-select"
                      value={selectedPackageId}
                      onChange={(e) => onChangePackageId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
                    >
                      {PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} — {pkg.prices[currency]} ({pkg.timeline})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="client-name"
                        className="block text-sm font-semibold text-slate-950 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Daniel Mercer"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700" role="alert">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="client-contact"
                        className="block text-sm font-semibold text-slate-950 mb-1.5"
                      >
                        Email or WhatsApp Number
                      </label>
                      <input
                        id="client-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="you@company.com or +44..."
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
                      />
                      {errors.contact && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700" role="alert">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.contact}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="company-country"
                      className="block text-sm font-semibold text-slate-950 mb-1.5"
                    >
                      Company & Country (Optional)
                    </label>
                    <input
                      id="company-country"
                      type="text"
                      value={companyCountry}
                      onChange={(e) => setCompanyCountry(e.target.value)}
                      placeholder="e.g. Horizon Realty · London, UK"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="project-brief"
                      className="block text-sm font-semibold text-slate-950 mb-1.5"
                    >
                      What would you like us to build?
                    </label>
                    <textarea
                      id="project-brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Describe your AI software, chatbot goals, or website requirements and target launch date..."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-[#1D4ED8]"
                    />
                    {errors.brief && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700" role="alert">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.brief}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Confirm & Prepare Order</span>
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Direct WhatsApp: {CONTACT_INFO.whatsappDisplay}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
