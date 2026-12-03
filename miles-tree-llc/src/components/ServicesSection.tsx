import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { TREE_SERVICES } from '../data/milesTreeData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceId: string) => void;
}

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(TREE_SERVICES[0].id);
  const activeService =
    TREE_SERVICES.find((item) => item.id === activeId) ?? TREE_SERVICES[0];

  const featuredVisualServices = TREE_SERVICES.filter((s) => Boolean(s.image));

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#DFE3DC] bg-white"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DFE3DC]">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#165B38] tracking-wide mb-2">
              Core Capabilities
            </p>
            <h2
              id="services-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121814] text-balance"
            >
              Complete residential &amp; commercial tree care, built around safety.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#46524A] max-w-md leading-relaxed">
            From technical removals over steep roofs to delicate canopy shaping and
            below-grade stump grinding, select any service below to inspect what is
            included.
          </p>
        </div>

        {/* Interactive Service Scope Inspector (Asymmetric 12-col split) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 6 numbered clickable service selectors */}
          <div
            className="lg:col-span-5 divide-y divide-[#DFE3DC] border border-[#DFE3DC] rounded-xl bg-[#F7F7F5] overflow-hidden"
            role="tablist"
            aria-label="Tree care services"
          >
            {TREE_SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(service.id)}
                  className={`w-full text-left px-5 py-4 transition-colors duration-150 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#165B38] ${
                    isSelected
                      ? 'bg-[#111C16] text-white'
                      : 'bg-transparent text-[#121814] hover:bg-[#EFF1ED]'
                  }`}
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className={`text-xs font-semibold tabular-nums shrink-0 ${
                        isSelected ? 'text-[#6EC28F]' : 'text-[#68736B]'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <span className="font-display text-base font-semibold truncate">
                      {service.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                      isSelected ? 'text-[#6EC28F] translate-x-0.5' : 'text-[#68736B]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active service detail panel + CTA #3 */}
          <div
            role="tabpanel"
            className="lg:col-span-7 border border-[#DFE3DC] rounded-xl bg-[#F7F7F5] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium text-[#68736B] tabular-nums">
                Service {activeService.number} of 06
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                Free On-Site Assessment
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#121814]">
                {activeService.title}
              </h3>
              <p className="mt-3 text-base text-[#46524A] leading-relaxed">
                {activeService.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#DFE3DC] pt-6">
                {activeService.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#121814]"
                  >
                    <Check
                      className="w-4 h-4 text-[#165B38] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DFE3DC] flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm text-[#46524A]">
                Includes complete brush chipping &amp; lawn cleanup.
              </span>
              <button
                type="button"
                onClick={() => onSelectServiceForQuote(activeService.id)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#165B38] hover:bg-[#10452A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B38]"
              >
                <span>Get Estimate for {activeService.shortLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 3 Visual Proof Cards for Core Services (Asymmetric 3-column photographic showcase) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredVisualServices.map((item) => (
            <article
              key={item.id}
              className="group border border-[#DFE3DC] rounded-xl overflow-hidden bg-[#F7F7F5] flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#18261E]">
                {item.image && (
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs font-medium text-[#68736B] tabular-nums">
                    {item.number}. {item.shortLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#121814]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#46524A] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#DFE3DC]">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(item.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#165B38] hover:text-[#10452A] transition-colors cursor-pointer"
                  >
                    <span>Request {item.shortLabel} Quote</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
