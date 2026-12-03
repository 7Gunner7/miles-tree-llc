import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/milesTreeData';

interface EmergencyBannerProps {
  onBookStormCheck: () => void;
}

export function EmergencyBanner({ onBookStormCheck }: EmergencyBannerProps) {
  return (
    <section
      aria-labelledby="storm-heading"
      className="py-16 sm:py-20 bg-[#111C16] text-white"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-[#7FD1A0] tracking-wide mb-3">
              Storm Damage &amp; Hazard Mitigation
            </p>
            <h2
              id="storm-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance"
            >
              Downed limbs or leaning trees threatening your roof?
            </h2>
            <p className="mt-4 text-base text-[#D3DDD6] leading-relaxed max-w-[58ch]">
              Severe Coulee Region winds and heavy ice can split mature limbs overnight.
              Our insured rigging and climbing crew responds 7 days a week to stabilize
              hazards safely before structural damage spreads.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center justify-end gap-3.5">
            <button
              type="button"
              onClick={onBookStormCheck}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#111C16] bg-white hover:bg-[#EFF1ED] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Book Urgent Storm Check</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#1D3025] hover:bg-[#274031] border border-[#355241] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="w-4 h-4 text-[#7FD1A0]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
