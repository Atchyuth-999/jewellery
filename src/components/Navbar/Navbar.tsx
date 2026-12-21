import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, MapPin, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { MAIN_NAVIGATION } from '../../data/navigation';
import { useStore } from '../../context/StoreContext';

export function Navbar() {
  const { cartCount, wishlist, profile, setIsCartOpen, setIsSearchOpen } = useStore();
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  return (
    <>
      {/* Slim Top Announcement Bar */}
      <div className="bg-[#3B3028] text-[#F8F4EC] text-xs py-2 px-4">
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="tracking-wide text-[12px] text-[#F8F4EC]/90 m-0">
            BIS 916 Hallmarked 22K Gold <span className="mx-1.5 text-[#D4AF37]" aria-hidden="true">·</span> IGI &amp; GIA Certified Diamonds <span className="mx-1.5 text-[#D4AF37]" aria-hidden="true">·</span> Flagship Salon: Kukatpally, Hyderabad
          </p>
          <div className="hidden sm:flex items-center gap-5 text-[12px]">
            <Link
              to="/stores"
              className="inline-flex items-center gap-1.5 text-[#F8F4EC] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Kukatpally &amp; Boutiques</span>
            </Link>
            <Link
              to="/faq"
              className="text-[#F8F4EC]/90 hover:text-[#D4AF37] transition-colors whitespace-nowrap"
            >
              Purity &amp; Care FAQ
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header — open in landing view and persistently visible on scroll */}
      <header className="sticky top-0 bg-[#FFFFFF]/98 backdrop-blur-sm border-b border-[#3B3028]/12 shadow-[0_2px_12px_rgba(59,48,40,0.06)] z-40">
        {/* Top Utility Row: Menu / Brand / Actions */}
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 lg:h-16 gap-4">
            {/* Left: Mobile Trigger + Quick Boutique Link */}
            <div className="flex items-center gap-3 lg:flex-1">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 text-[#3B3028] hover:text-[#8C6B3F] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link
                to="/stores"
                className="hidden lg:inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#6E5D50] hover:text-[#8C6B3F] transition-colors whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-[#8C6B3F]" />
                <span>Kukatpally, Hyderabad</span>
              </Link>
            </div>

            {/* Center: Brand Wordmark */}
            <Link
              to="/"
              className="text-[22px] lg:text-[26px] font-bold tracking-[0.24em] uppercase text-[#3B3028] whitespace-nowrap shrink-0 hover:text-[#8C6B3F] transition-colors"
            >
              SUVARNA
            </Link>

            {/* Right: Search, Wishlist, Account, Bag */}
            <div className="flex items-center justify-end gap-1 sm:gap-2 lg:flex-1 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-[#3B3028] hover:text-[#8C6B3F] transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                aria-label="Search jewellery"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                to="/wishlist"
                className="relative p-2 text-[#3B3028] hover:text-[#8C6B3F] transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                aria-label={`Wishlist (${wishlist.length} items)`}
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#D4AF37] text-[#3B3028] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link
                to="/account"
                className="p-2 text-[#3B3028] hover:text-[#8C6B3F] transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                aria-label={profile.isSignedIn ? 'Your Suvarna account' : 'Sign in'}
              >
                <User className="w-5 h-5" />
              </Link>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-[#3B3028] hover:text-[#8C6B3F] transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                aria-label={`Shopping bag (${cartCount} items)`}
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#3B3028] text-[#F8F4EC] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Open Desktop Category Bar */}
        <div className="hidden lg:block border-t border-[#3B3028]/8 bg-[#FFFFFF]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Primary navigation"
              className="flex items-center justify-center gap-5 xl:gap-7 2xl:gap-8 h-11"
            >
              {MAIN_NAVIGATION.map((item) => {
                const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
                const isOpen = openDropdown === item.label;
                const currentFull = `${location.pathname}${location.search}`;
                const isActive = item.to.includes('?')
                  ? currentFull === item.to
                  : location.pathname === item.to && !location.search;

                return (
                  <div
                    key={item.label}
                    className="relative h-full flex items-center"
                    onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                    onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className={`inline-flex items-center gap-1 text-[13px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 py-1 ${
                        isActive
                          ? 'text-[#3B3028] border-[#D4AF37]'
                          : 'text-[#3B3028]/85 border-transparent hover:text-[#8C6B3F] hover:border-[#D4AF37]/60'
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[#8C6B3F]' : 'text-[#3B3028]/60'
                          }`}
                        />
                      )}
                    </Link>

                    {hasDropdown && isOpen && (
                      <div
                        className="absolute left-0 top-full w-64 bg-[#FFFFFF] border border-[#3B3028]/12 shadow-lg py-2.5 z-50"
                        role="menu"
                      >
                        {item.dropdown!.map((sub) => (
                          <Link
                            key={sub.to + sub.label}
                            to={sub.to}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2.5 hover:bg-[#F8F4EC] transition-colors"
                            role="menuitem"
                          >
                            <div className="text-[13.5px] font-medium text-[#3B3028]">{sub.label}</div>
                            {sub.description && (
                              <div className="text-[12px] text-[#6E5D50] mt-0.5">{sub.description}</div>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-[#3B3028]/50 backdrop-blur-[1px]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-full max-w-xs bg-[#FFFFFF] h-full overflow-y-auto shadow-xl flex flex-col">
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#3B3028]/12 bg-[#F8F4EC]">
                <span className="text-lg font-bold tracking-[0.2em] text-[#3B3028]">SUVARNA</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#3B3028] min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 px-4 py-4 divide-y divide-[#3B3028]/10">
                {MAIN_NAVIGATION.map((item) => {
                  const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
                  const isExpanded = mobileExpanded === item.label;

                  return (
                    <div key={item.label} className="py-2.5">
                      {hasDropdown ? (
                        <>
                          <div className="flex items-center justify-between">
                            <Link
                              to={item.to}
                              onClick={() => setMobileMenuOpen(false)}
                              className="text-[15px] font-medium text-[#3B3028] py-1.5"
                            >
                              {item.label}
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                setMobileExpanded(isExpanded ? null : item.label)
                              }
                              className="p-2 text-[#8C6B3F] min-h-[44px] min-w-[44px] flex items-center justify-center"
                              aria-label={`Toggle ${item.label} submenu`}
                            >
                              <ChevronDown
                                className={`w-4 h-4 transition-transform ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                          </div>
                          {isExpanded && (
                            <div className="pl-3 pt-1 pb-2 space-y-1.5">
                              {item.dropdown!.map((sub) => (
                                <Link
                                  key={sub.to + sub.label}
                                  to={sub.to}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block py-1.5 text-[14px] text-[#6E5D50] hover:text-[#3B3028]"
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <Link
                          to={item.to}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-[15px] font-medium text-[#3B3028] py-2"
                        >
                          {item.label}
                        </Link>
                      )}
                    </div>
                  );
                })}

                <div className="pt-4 space-y-2">
                  <Link
                    to="/stores"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 py-2 text-[14px] font-medium text-[#8C6B3F]"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Boutique Locator</span>
                  </Link>
                  <Link
                    to="/cart"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 py-2 text-[14px] font-medium text-[#3B3028]"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Shopping Bag ({cartCount})</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
