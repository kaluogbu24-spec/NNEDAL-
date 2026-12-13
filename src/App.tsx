/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { TopContactBar } from './components/TopContactBar';
import { WholesaleDeliverySection } from './components/WholesaleDeliverySection';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<string>('Rice');
  const [enquiryTriggerCount, setEnquiryTriggerCount] = useState<number>(0);

  const navigateToEnquiry = (productName: string) => {
    setSelectedProduct(productName);
    setEnquiryTriggerCount((count) => count + 1);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-forest focus:text-ivory focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <TopContactBar />
      <Navbar onRequestQuote={() => navigateToEnquiry('Wholesale / Bulk Order')} />

      <main id="main-content" className="flex-1">
        <Hero />
        <ProductsSection onSelectProduct={navigateToEnquiry} />
        <WhyChooseSection />
        <WholesaleDeliverySection
          onRequestWholesaleQuote={() => navigateToEnquiry('Wholesale / Bulk Order')}
        />
        <AboutSection />
        <ContactSection
          selectedProduct={selectedProduct}
          enquiryTriggerCount={enquiryTriggerCount}
        />
      </main>

      <Footer />
    </div>
  );
}
