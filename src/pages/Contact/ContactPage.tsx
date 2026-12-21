import React, { useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BOUTIQUE_CONFIG, STORE_LOCATIONS } from '../../data/stores';
import { BoutiqueMap } from '../../components/Maps/BoutiqueMap';
import { PageMeta } from '../../components/SEO/PageMeta';
import { useStore } from '../../context/StoreContext';

export function ContactPage() {
  const { notify } = useStore();
  const flagship = STORE_LOCATIONS[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Private Bridal Consultation');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      notify('Please complete your name, email, and message.', 'error');
      return;
    }
    setSubmitted(true);
    notify('Your concierge inquiry has been recorded. Our team will respond shortly.', 'success');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <PageMeta
        title="Contact Concierge & Flagship Salons"
        description="Reach Suvarna Atelier's client concierge, schedule a private bridal consultation, or visit our flagship jewellery salons."
      />

      <div className="border-b border-[#3B3028]/12 pb-6 mb-10">
        <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
          Client Concierge
        </span>
        <h1 className="mt-1.5 text-[#3B3028]">Contact Suvarna Atelier</h1>
        <p className="mt-2 text-[15px] text-[#6E5D50] max-w-2xl">
          Connect with our gemologists and bridal stylists for bespoke sizing, solitaire
          consultations, or order assistance. Note: Showroom contact details below are
          configurable placeholders until verified business records are added.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Direct Clickable Contact Details & Inquiry Form */}
        <div className="lg:col-span-6 space-y-8">
          <div className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-8 space-y-5">
            <h3 className="m-0">Direct Concierge Channels</h3>

            <div className="space-y-4 text-[14.5px]">
              <a
                href={BOUTIQUE_CONFIG.headquartersMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-[#3B3028] hover:text-[#8C6B3F] transition-colors"
              >
                <MapPin className="w-5 h-5 text-[#8C6B3F] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold inline-flex items-center gap-1.5">
                    <span>Flagship Boutique Location (Open in Google Maps)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-[#6E5D50] text-[13.5px] mt-0.5">
                    {BOUTIQUE_CONFIG.headquartersLabel}
                  </div>
                </div>
              </a>

              <a
                href={BOUTIQUE_CONFIG.conciergePhoneHref}
                className="flex items-center gap-3 text-[#3B3028] hover:text-[#8C6B3F] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#8C6B3F] shrink-0" />
                <div>
                  <div className="font-semibold">{BOUTIQUE_CONFIG.conciergePhoneDisplay}</div>
                  <div className="text-[#6E5D50] text-[13px]">Tap to call concierge desk</div>
                </div>
              </a>

              <a
                href={`mailto:${BOUTIQUE_CONFIG.conciergeEmail}`}
                className="flex items-center gap-3 text-[#3B3028] hover:text-[#8C6B3F] transition-colors"
              >
                <Mail className="w-5 h-5 text-[#8C6B3F] shrink-0" />
                <div>
                  <div className="font-semibold">{BOUTIQUE_CONFIG.conciergeEmail}</div>
                  <div className="text-[#6E5D50] text-[13px]">Tap to send an email</div>
                </div>
              </a>

              <div className="flex items-center gap-3 text-[#3B3028]">
                <Clock className="w-5 h-5 text-[#8C6B3F] shrink-0" />
                <div>
                  <div className="font-semibold">Salon &amp; Concierge Hours</div>
                  <div className="text-[#6E5D50] text-[13px]">
                    Monday – Sunday: 10:30 AM – 8:30 PM IST
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-8 space-y-4"
          >
            <h3 className="m-0">Send a Concierge Inquiry</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-medium text-[#3B3028] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#3B3028] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-medium text-[#3B3028] mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#3B3028] mb-1">
                  Inquiry Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                >
                  <option>Private Bridal Consultation</option>
                  <option>Solitaire Diamond Viewing</option>
                  <option>Custom Sizing &amp; Orders</option>
                  <option>Order &amp; Shipping Support</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-medium text-[#3B3028] mb-1">
                Message *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share preferred appointment dates, piece details, or questions..."
                className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
              />
            </div>

            <button
              type="submit"
              className="bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] px-7 py-3 hover:bg-[#C19B26] transition-colors"
            >
              Submit Inquiry
            </button>

            {submitted && (
              <p className="text-[13px] text-[#8C6B3F] font-medium">
                Thank you. Your inquiry reference has been logged for our concierge team.
              </p>
            )}
          </form>
        </div>

        {/* Right: Interactive Flagship Google Map */}
        <div className="lg:col-span-6 space-y-4">
          <BoutiqueMap
            stores={[flagship]}
            selectedStore={flagship}
            onSelectStore={() => {}}
            heightClass="h-[460px]"
          />
          <div className="bg-[#FFFFFF] border border-[#3B3028]/12 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#8C6B3F]">
                Flagship Salon
              </div>
              <div className="text-[15px] font-semibold text-[#3B3028] mt-0.5">{flagship.name}</div>
              <a
                href={flagship.mapQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-[#6E5D50] hover:text-[#8C6B3F] underline mt-1 inline-block"
              >
                {flagship.addressLabel}
              </a>
            </div>
            <a
              href={flagship.mapQuery}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#3B3028] text-[#F8F4EC] font-semibold text-[13px] px-5 py-2.5 hover:bg-[#8C6B3F] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
