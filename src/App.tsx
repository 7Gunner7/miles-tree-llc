/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { EmergencyBanner } from './components/EmergencyBanner';
import { StandardsAndAreaSection } from './components/StandardsAndAreaSection';
import { FaqSection } from './components/FaqSection';
import { EstimateSection } from './components/EstimateSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('tree-removal');
  const [selectedCommunity, setSelectedCommunity] = useState<string>('La Crosse');

  const scrollToEstimate = (serviceId?: string, communityName?: string) => {
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    if (communityName) {
      setSelectedCommunity(communityName);
    }
    const el = document.getElementById('estimate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#121814]">
      <Navbar onRequestEstimate={() => scrollToEstimate()} />

      <main className="flex-1">
        <Hero onRequestEstimate={() => scrollToEstimate()} />

        <ServicesSection
          onSelectServiceForQuote={(serviceId) => scrollToEstimate(serviceId)}
        />

        <EmergencyBanner
          onBookStormCheck={() => scrollToEstimate('emergency-storm')}
        />

        <StandardsAndAreaSection
          onSelectCommunityForQuote={(communityName) =>
            scrollToEstimate(undefined, communityName)
          }
        />

        <FaqSection onRequestEstimate={() => scrollToEstimate('assessments-cleanup')} />

        <EstimateSection
          preselectedServiceId={selectedServiceId}
          preselectedCommunity={selectedCommunity}
        />
      </main>

      <Footer />
    </div>
  );
}
