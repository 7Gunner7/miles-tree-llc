import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/milesTreeData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onRequestEstimate: (serviceId?: string) => void;
}

export function Hero({ onRequestEstimate }: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left editorial proposition column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
            <div>
              {/* Unboxed regional trust metadata */}
              <p className="text-xs sm:text-sm font-medium text-[#46524A] tracking-wide mb-5">
                La Crosse County, WI
                <span aria-hidden="true" className="mx-2 text-[#9AA49C]">
                  ·
                </span>
                Veteran-Owned
                <span aria-hidden="true" className="mx-2 text-[#9AA49C]">
                  ·
                </span>
                Fully Insured
              </p>

              <h1
                id="hero-heading"
                className="font-display font-bold tracking-tight text-[#121814] text-balance leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
              >
                Precision tree removal, pruning, and care across La Crosse.
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#46524A] max-w-[54ch]">
                Miles Tree LLC protects homes, roofs, and mature trees with safe rigging,
                structural canopy pruning, thorough stump grinding, and spotless yard
                cleanup—backed by honest on-site estimates.
              </p>
            </div>

            {/* Primary CTA block */}
            <div className="mt-8 pt-6 border-t border-[#DFE3DC]">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onRequestEstimate()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#165B38] hover:bg-[#10452A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B38]"
                >
                  <span>Schedule Free Estimate</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#121814] bg-white hover:bg-[#EFF1ED] border border-[#DFE3DC] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B38]"
                >
                  <Phone className="w-4 h-4 text-[#165B38]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              <p className="mt-3.5 text-xs sm:text-sm text-[#68736B] tabular-nums">
                Free walkthrough quotes Mon–Sat 8:00 AM – 8:00 PM · Sun 8:00 AM – 12:00 PM
              </p>
            </div>
          </div>

          {/* Right dominant 16:9 / stretched photographic anchor */}
          <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-[#DFE3DC] bg-[#111C16] min-h-[300px] lg:min-h-[460px]">
            <ResilientImage
              src={BUSINESS_INFO.heroImage}
              alt="Miles Tree LLC arborist trimming a mature oak canopy above a home in La Crosse, Wisconsin"
              fallbackTitle="Miles Tree LLC · La Crosse Arbor Care"
              priority
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
              <p className="text-xs font-medium text-white/80 tracking-wide">
                On-Site Tree Care · La Crosse &amp; Coulee Region
              </p>
              <p className="mt-1 font-display text-base sm:text-lg font-semibold text-white">
                Safe rigging above structures, power drops, and river-bluff lots.
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip directly beneath hero split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[#DFE3DC] rounded-xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#DFE3DC] overflow-hidden">
          <div className="p-5 sm:p-6">
            <p className="font-display text-2xl sm:text-[26px] font-bold text-[#121814] tabular-nums">
              5.0 / 5.0
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#46524A]">
              Rated across 95+ local La Crosse reviews
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-display text-2xl sm:text-[26px] font-bold text-[#121814]">
              $0 Estimates
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#46524A]">
              On-site walkthrough &amp; written quote
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-display text-2xl sm:text-[26px] font-bold text-[#121814] tabular-nums">
              7 Days / Wk
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#46524A]">
              Extended hours &amp; storm damage response
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-display text-2xl sm:text-[26px] font-bold text-[#121814]">
              100% Insured
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#46524A]">
              Veteran-owned crew &amp; full yard cleanup
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
