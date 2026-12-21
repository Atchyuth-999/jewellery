import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Mail, MapPin, Phone, Youtube, Facebook } from 'lucide-react';
import { BOUTIQUE_CONFIG } from '../../data/stores';
import { useStore } from '../../context/StoreContext';

export function Footer() {
  const { notify } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      notify('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    setEmail('');
    notify('Welcome to the Suvarna Atelier private journal.', 'success');
  };

  return (
    <footer className="bg-[#3B3028] text-[#F8F4EC] border-t border-[#D4AF37]/30">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Introduction & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <Link
                to="/"
                className="text-2xl font-bold tracking-[0.22em] uppercase text-[#F8F4EC] hover:text-[#D4AF37] transition-colors"
              >
                SUVARNA
              </Link>
              <p className="text-[13.5px] text-[#F8F4EC]/80 leading-relaxed mt-3 max-w-sm">
                Crafting BIS 916 hallmarked 22K gold, IGI-certified natural diamonds, and heirloom
                bridal collections rooted in authentic Indian artistry.
              </p>
            </div>

            <div className="space-y-2.5 text-[13.5px] text-[#F8F4EC]/85">
              <a
                href={BOUTIQUE_CONFIG.headquartersMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#D4AF37] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{BOUTIQUE_CONFIG.headquartersLabel}</span>
              </a>

              <a
                href={BOUTIQUE_CONFIG.conciergePhoneHref}
                className="flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{BOUTIQUE_CONFIG.conciergePhoneDisplay}</span>
              </a>

              <a
                href={`mailto:${BOUTIQUE_CONFIG.conciergeEmail}`}
                className="flex items-center gap-2.5 hover:text-[#D4AF37] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{BOUTIQUE_CONFIG.conciergeEmail}</span>
              </a>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suvarna Atelier on Instagram"
                className="w-9 h-9 rounded-full border border-[#F8F4EC]/25 flex items-center justify-center text-[#F8F4EC] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suvarna Atelier on Facebook"
                className="w-9 h-9 rounded-full border border-[#F8F4EC]/25 flex items-center justify-center text-[#F8F4EC] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suvarna Atelier on YouTube"
                className="w-9 h-9 rounded-full border border-[#F8F4EC]/25 flex items-center justify-center text-[#F8F4EC] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-[13px] font-semibold tracking-[0.12em] uppercase text-[#D4AF37]">
              Jewellery
            </h5>
            <ul className="space-y-2.5 text-[13.5px] text-[#F8F4EC]/85">
              <li>
                <Link to="/shop" className="hover:text-[#D4AF37] transition-colors">
                  Shop All Jewellery
                </Link>
              </li>
              <li>
                <Link to="/gold-jewellery" className="hover:text-[#D4AF37] transition-colors">
                  Gold Jewellery
                </Link>
              </li>
              <li>
                <Link to="/diamond-jewellery" className="hover:text-[#D4AF37] transition-colors">
                  Diamond Jewellery
                </Link>
              </li>
              <li>
                <Link to="/bridal" className="hover:text-[#D4AF37] transition-colors">
                  Bridal Collection
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Earrings" className="hover:text-[#D4AF37] transition-colors">
                  Earrings
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Rings" className="hover:text-[#D4AF37] transition-colors">
                  Solitaire & Rings
                </Link>
              </li>
            </ul>
          </div>

          {/* House & Boutiques */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-[13px] font-semibold tracking-[0.12em] uppercase text-[#D4AF37]">
              Maison & Services
            </h5>
            <ul className="space-y-2.5 text-[13.5px] text-[#F8F4EC]/85">
              <li>
                <Link to="/about" className="hover:text-[#D4AF37] transition-colors">
                  About Suvarna Atelier
                </Link>
              </li>
              <li>
                <Link to="/stores" className="hover:text-[#D4AF37] transition-colors">
                  Store Locator
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D4AF37] transition-colors">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#D4AF37] transition-colors">
                  FAQ & Purity Guide
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-[#D4AF37] transition-colors">
                  Patron Account
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#D4AF37] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#D4AF37] transition-colors">
                  Terms, Shipping & Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="text-[13px] font-semibold tracking-[0.12em] uppercase text-[#D4AF37]">
              Private Preview Invitations
            </h5>
            <p className="text-[13.5px] text-[#F8F4EC]/80 leading-relaxed">
              Receive seasonal bridal lookbooks, trunk show invitations, and new atelier releases.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="flex items-stretch border border-[#F8F4EC]/25 bg-[#3B3028] focus-within:border-[#D4AF37]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Newsletter email address"
                  className="flex-1 bg-transparent px-3.5 py-2.5 text-[13.5px] text-[#F8F4EC] placeholder:text-[#F8F4EC]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 bg-[#D4AF37] text-[#3B3028] font-semibold text-[13px] hover:bg-[#C19B26] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[12px] text-[#D4AF37]">
                  Thank you. You are subscribed to private atelier dispatches.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="mt-12 pt-6 border-t border-[#F8F4EC]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#F8F4EC]/70">
          <p className="m-0">
            © {new Date().getFullYear()} Suvarna Atelier Fine Jewellers. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#D4AF37] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#D4AF37] transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/faq" className="hover:text-[#D4AF37] transition-colors">
              Shipping & Exchanges
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
