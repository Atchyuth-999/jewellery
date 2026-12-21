import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQ_CATEGORIES } from '../../data/categories';
import { PageMeta } from '../../components/SEO/PageMeta';

export function FAQPage() {
  const [openKey, setOpenKey] = useState<string>('0-0');

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <PageMeta
        title="Frequently Asked Questions"
        description="Answers on BIS 916 gold purity, GIA & IGI diamond certification, insured jewellery delivery, lifetime exchange, and care."
      />

      <div className="border-b border-[#3B3028]/12 pb-6 mb-10">
        <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
          Patron Guide
        </span>
        <h1 className="mt-1.5 text-[#3B3028]">Frequently Asked Questions</h1>
        <p className="mt-2 text-[14.5px] text-[#6E5D50]">
          Everything you need to know about BIS hallmarking, diamond dossiers, insured delivery,
          returns, and bespoke orders.
        </p>
      </div>

      <div className="space-y-10">
        {FAQ_CATEGORIES.map((group, gIdx) => (
          <section key={group.category} className="space-y-3">
            <h3 className="text-[#3B3028]">{group.category}</h3>
            <div className="bg-[#FFFFFF] border border-[#3B3028]/12 divide-y divide-[#3B3028]/10">
              {group.items.map((item, iIdx) => {
                const key = `${gIdx}-${iIdx}`;
                const isOpen = openKey === key;
                return (
                  <div key={key}>
                    <button
                      type="button"
                      onClick={() => setOpenKey(isOpen ? '' : key)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8F4EC]/60 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[15px] font-semibold text-[#3B3028]">{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#8C6B3F] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-[14.5px] text-[#6E5D50] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h4 className="m-0">Need personalized gemological guidance?</h4>
          <p className="text-[14px] text-[#6E5D50] mt-1">
            Speak directly with our concierge team regarding sizing, custom orders, or exchange
            estimates.
          </p>
        </div>
        <Link
          to="/contact"
          className="bg-[#D4AF37] text-[#3B3028] font-semibold text-[13.5px] px-6 py-3 hover:bg-[#C19B26] whitespace-nowrap shrink-0 text-center"
        >
          Contact Concierge
        </Link>
      </div>
    </main>
  );
}
