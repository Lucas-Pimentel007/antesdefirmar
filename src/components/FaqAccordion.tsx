import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/productData';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#0F2A43]/12 border-y border-[#0F2A43]/12">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left text-[16px] font-bold leading-snug text-[#0F2A43] transition-colors hover:text-[#0E7C7B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7C7B] sm:text-[17px]"
              >
                <span className="font-body normal-case">{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#0E7C7B] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-5 pr-8 text-[15px] leading-relaxed text-[#2B2B2B]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
