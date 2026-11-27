/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArticlesSection } from './components/ArticlesSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderSection } from './components/OrderSection';
import { PackagesSection } from './components/PackagesSection';
import { WorkSection } from './components/WorkSection';
import { CurrencyCode, PackageTier } from './data/agencyData';

export default function App() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    '24/7 AI Chatbot & Agent',
    'High-Converting Brand Website',
  ]);
  const [selectedPackageId, setSelectedPackageId] = useState<string>('growth-ai');
  const [activeCurrency, setActiveCurrency] = useState<CurrencyCode>('USD');

  const scrollToOrder = () => {
    const el = document.getElementById('order');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const handleSelectCapability = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName) ? prev : [...prev, serviceName]
    );
    scrollToOrder();
  };

  const handleSelectPackage = (pkg: PackageTier, currency: CurrencyCode) => {
    setSelectedPackageId(pkg.id);
    setActiveCurrency(currency);
    setSelectedServices(pkg.defaultServices);
    scrollToOrder();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-slate-950">
      <Navbar onStartOrder={scrollToOrder} />
      <main className="flex-1">
        <HeroSection onStartOrder={scrollToOrder} />
        <CapabilitiesSection onSelectCapability={handleSelectCapability} />
        <WorkSection />
        <ArticlesSection onOrderFromArticle={handleSelectCapability} />
        <PackagesSection
          selectedPackageId={selectedPackageId}
          currency={activeCurrency}
          onChangeCurrency={setActiveCurrency}
          onSelectPackage={handleSelectPackage}
        />
        <OrderSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          selectedPackageId={selectedPackageId}
          onChangePackageId={setSelectedPackageId}
          currency={activeCurrency}
        />
      </main>
      <Footer />
    </div>
  );
}
