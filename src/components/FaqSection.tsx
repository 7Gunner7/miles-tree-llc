import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/milesTreeData';

interface FaqSectionProps {
  onRequestEstimate: () => void;
}

export function FaqSection({ onRequestEstimate }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#F7F7F5] border-t border-[#DFE3DC]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm font-medium text-[#165B38] tracking-wide mb-2">
              Common Questions
            </p>
            <h2
              id="faq-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121814] text-balance"
            >
              Answers before we step onto your lawn.
            </h2>
            <p className="mt-4 text-base text-[#46524A] leading-relaxed">
              Have a specific question about a leaning oak, stump depth, or overhanging
              branches near a garage? Reach out for a free property check.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={onRequestEstimate}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#121814] bg-white hover:bg-[#EFF1ED] border border-[#DFE3DC] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B38]"
              >
                <span>Ask About Your Trees</span>
                <ArrowRight className="w-4 h-4 text-[#165B38]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#DFE3DC] border-y border-[#DFE3DC] bg-white rounded-xl overflow-hidden border-x">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F7F7F5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#165B38]"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#121814]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#46524A] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-base text-[#46524A] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
