import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  BUSINESS_INFO,
  QUALITY_STANDARDS,
  SERVICE_COMMUNITIES,
} from '../data/milesTreeData';
import { ResilientImage } from './ResilientImage';

interface StandardsAndAreaSectionProps {
  onSelectCommunityForQuote: (communityName: string) => void;
}

export function StandardsAndAreaSection({
  onSelectCommunityForQuote,
}: StandardsAndAreaSectionProps) {
  const [selectedCity, setSelectedCity] = useState<string>(
    SERVICE_COMMUNITIES[0].name
  );

  const activeCommunity =
    SERVICE_COMMUNITIES.find((c) => c.name === selectedCity) ??
    SERVICE_COMMUNITIES[0];

  return (
    <>
      {/* Standards Section */}
      <section
        id="standards"
        aria-labelledby="standards-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#F7F7F5]"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs sm:text-sm font-medium text-[#165B38] tracking-wide mb-2">
                Why Homeowners Choose Us
              </p>
              <h2
                id="standards-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121814] text-balance"
              >
                Built on discipline, clear pricing, and clean yards.
              </h2>
              <p className="mt-4 text-base text-[#46524A] leading-relaxed">
                With a 5.0-star reputation across more than 95 local reviews, La Crosse
                homeowners rely on Miles Tree LLC for punctual communication, careful
                rigging near structures, and thorough cleanup.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 border-t lg:border-t-0 lg:border-l border-[#DFE3DC] pt-8 lg:pt-0 lg:pl-10">
              {QUALITY_STANDARDS.map((item) => (
                <div key={item.number} className="pb-6 border-b border-[#DFE3DC]">
                  <span className="text-xs font-semibold text-[#165B38] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#121814]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#46524A] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* La Crosse County Service Area Section */}
      <section
        id="service-area"
        aria-labelledby="area-heading"
        className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#DFE3DC]"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Interactive Coverage Selector */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-[#165B38] tracking-wide mb-2">
                  Local Service Coverage
                </p>
                <h2
                  id="area-heading"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121814] text-balance"
                >
                  Serving La Crosse County &amp; the surrounding Coulee Region.
                </h2>
                <p className="mt-3 text-base text-[#46524A] leading-relaxed">
                  Select your community below to confirm local crew coverage and request
                  an on-site tree walkthrough at your address.
                </p>

                {/* Interactive Community Filter Tabs */}
                <div
                  className="mt-6 flex flex-wrap gap-2"
                  role="group"
                  aria-label="Select La Crosse area community"
                >
                  {SERVICE_COMMUNITIES.map((community) => {
                    const active = community.name === activeCommunity.name;
                    return (
                      <button
                        key={community.name}
                        type="button"
                        onClick={() => setSelectedCity(community.name)}
                        className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#111C16] text-white border-[#111C16]'
                            : 'bg-[#F7F7F5] text-[#121814] border-[#DFE3DC] hover:bg-[#EFF1ED]'
                        }`}
                      >
                        {community.name}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Community Details */}
                <div className="mt-6 p-5 sm:p-6 rounded-xl border border-[#DFE3DC] bg-[#F7F7F5]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#68736B] tabular-nums">
                        {activeCommunity.county}
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        ZIP {activeCommunity.zipCodes}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#121814]">
                        {activeCommunity.name}, WI Tree Care
                      </h3>
                      <p className="mt-1.5 text-sm text-[#46524A]">
                        {activeCommunity.responseNote}
                      </p>
                    </div>
                    <MapPin
                      className="w-5 h-5 text-[#165B38] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#DFE3DC] flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#46524A]">
                  Outside these towns? Call to confirm rural Coulee Region coverage.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectCommunityForQuote(activeCommunity.name)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#165B38] hover:bg-[#10452A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B38]"
                >
                  <span>Request Walkthrough in {activeCommunity.name}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right: La Crosse River Bluff Landscape Photography */}
            <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-[#DFE3DC] bg-[#111C16] min-h-[300px] lg:min-h-[420px]">
              <ResilientImage
                src={BUSINESS_INFO.bluffImage}
                alt="Forested bluffs and mature neighborhood street trees overlooking La Crosse, Wisconsin"
                fallbackTitle="La Crosse & Coulee Region Service Area"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                <p className="text-xs font-medium text-white/80 tabular-nums">
                  {BUSINESS_INFO.addressLine1} · {BUSINESS_INFO.addressLine2}
                </p>
                <p className="mt-1 font-display text-base sm:text-lg font-semibold text-white">
                  Local expertise for bluff slopes, riverfront cottonwoods, and historic
                  oak canopies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
