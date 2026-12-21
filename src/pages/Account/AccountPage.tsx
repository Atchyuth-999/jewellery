import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, MapPin, Package, Plus, Trash2, User } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS, formatInr } from '../../data/products';
import { PageMeta } from '../../components/SEO/PageMeta';

export function AccountPage() {
  const {
    profile,
    updateProfile,
    signOut,
    orders,
    addresses,
    saveAddress,
    removeAddress,
    wishlist,
    notify,
  } = useStore();

  const [authTab, setAuthTab] = useState<'login' | 'register' | 'forgot'>('login');
  const [accountSection, setAccountSection] = useState<'profile' | 'orders' | 'addresses' | 'wishlist'>(
    'profile'
  );

  // Auth form fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regCity, setRegCity] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');

  // New Address form
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrName, setAddrName] = useState(profile.fullName);
  const [addrPhone, setAddrPhone] = useState(profile.phone);
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrPincode, setAddrPincode] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword.trim()) {
      notify('Enter your email and password.', 'error');
      return;
    }
    updateProfile({
      fullName: profile.fullName || loginEmail.split('@')[0],
      email: loginEmail.trim(),
      isSignedIn: true,
    });
    notify('Welcome back to Suvarna Atelier.', 'success');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      notify('Please complete all required registration fields.', 'error');
      return;
    }
    updateProfile({
      fullName: regName.trim(),
      email: regEmail.trim(),
      phone: regPhone.trim(),
      city: regCity.trim(),
      isSignedIn: true,
    });
    notify('Your Suvarna Patron account has been created.', 'success');
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      notify('Please enter your registered email address.', 'error');
      return;
    }
    notify('Password reset instructions noted. Check your email once mail delivery is connected.', 'info');
    setForgotEmail('');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrName.trim() || !addrStreet.trim() || !addrCity.trim() || !addrPincode.trim()) {
      notify('Please fill all address fields.', 'error');
      return;
    }
    saveAddress({
      label: addrLabel,
      fullName: addrName.trim(),
      phone: addrPhone.trim(),
      street: addrStreet.trim(),
      city: addrCity.trim(),
      state: addrState.trim(),
      pincode: addrPincode.trim(),
      isDefault: addresses.length === 0,
    });
    setAddrStreet('');
    setAddrCity('');
    setAddrState('');
    setAddrPincode('');
  };

  const savedWishlist = PRODUCTS.filter((p) => wishlist.includes(p.id));

  if (!profile.isSignedIn) {
    return (
      <main className="max-w-xl mx-auto px-4 sm:px-6 py-14">
        <PageMeta
          title="Patron Account — Sign In or Register"
          description="Sign in or register for a Suvarna Atelier Patron Account to manage orders, saved addresses, and wishlist."
        />

        <div className="bg-[#FFFFFF] border border-[#3B3028]/12 p-7 sm:p-10 space-y-6">
          <div className="text-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
              Suvarna Patron Circle
            </span>
            <h1 className="mt-1.5 text-[#3B3028]">Your Account</h1>
            <p className="text-[13.5px] text-[#6E5D50] mt-1">
              Local browser session profile for orders, addresses, and saved jewellery.
            </p>
          </div>

          <div className="grid grid-cols-3 border border-[#3B3028]/15 bg-[#F8F4EC] p-1 text-[13px] font-semibold">
            <button
              type="button"
              onClick={() => setAuthTab('login')}
              className={`py-2 transition-colors ${
                authTab === 'login' ? 'bg-[#3B3028] text-[#F8F4EC]' : 'text-[#3B3028]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthTab('register')}
              className={`py-2 transition-colors ${
                authTab === 'register' ? 'bg-[#3B3028] text-[#F8F4EC]' : 'text-[#3B3028]'
              }`}
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => setAuthTab('forgot')}
              className={`py-2 transition-colors ${
                authTab === 'forgot' ? 'bg-[#3B3028] text-[#F8F4EC]' : 'text-[#3B3028]'
              }`}
            >
              Reset
            </button>
          </div>

          {authTab === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] py-3 hover:bg-[#C19B26] transition-colors"
              >
                Sign In
              </button>
            </form>
          )}

          {authTab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[13px] font-medium mb-1">Mobile</label>
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">City</label>
                  <input
                    type="text"
                    value={regCity}
                    onChange={(e) => setRegCity(e.target.value)}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-medium mb-1">Password *</label>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] py-3 hover:bg-[#C19B26] transition-colors"
              >
                Create Patron Account
              </button>
            </form>
          )}

          {authTab === 'forgot' && (
            <form onSubmit={handleForgot} className="space-y-4">
              <p className="text-[13.5px] text-[#6E5D50]">
                Enter your registered email address to request a password reset link.
              </p>
              <div>
                <label className="block text-[13px] font-medium mb-1">Registered Email</label>
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#3B3028] text-[#F8F4EC] font-semibold text-[14px] py-3 hover:bg-[#8C6B3F] transition-colors"
              >
                Request Reset Link
              </button>
            </form>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <PageMeta
        title="Patron Dashboard"
        description="Manage your Suvarna Atelier profile, jewellery reservations, saved addresses, and wishlist."
      />

      <div className="border-b border-[#3B3028]/12 pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
            Patron Account
          </span>
          <h1 className="mt-1.5 text-[#3B3028]">Welcome, {profile.fullName || 'Patron'}</h1>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="inline-flex items-center gap-2 border border-[#3B3028]/20 bg-[#FFFFFF] px-4 py-2 text-[13.5px] font-semibold text-[#3B3028] hover:border-[#D4AF37]"
        >
          <LogOut className="w-4 h-4 text-[#8C6B3F]" />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 bg-[#FFFFFF] border border-[#3B3028]/12 p-3 space-y-1">
          {[
            { id: 'profile', label: 'Profile Details', icon: User },
            { id: 'orders', label: `Order History (${orders.length})`, icon: Package },
            { id: 'addresses', label: `Saved Addresses (${addresses.length})`, icon: MapPin },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setAccountSection(tab.id as 'profile' | 'orders' | 'addresses')
                }
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-[14px] font-medium text-left transition-colors ${
                  accountSection === tab.id
                    ? 'bg-[#3B3028] text-[#F8F4EC]'
                    : 'text-[#3B3028] hover:bg-[#F8F4EC]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
          <Link
            to="/wishlist"
            className="w-full flex items-center justify-between px-4 py-3 text-[14px] font-medium text-[#3B3028] hover:bg-[#F8F4EC]"
          >
            <span>Saved Wishlist ({savedWishlist.length})</span>
          </Link>
        </aside>

        <div className="lg:col-span-9">
          {accountSection === 'profile' && (
            <section className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-8 space-y-4">
              <h3 className="m-0">Patron Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-medium mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) => updateProfile({ fullName: e.target.value })}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">Email Address</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => updateProfile({ email: e.target.value })}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">Phone</label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => updateProfile({ phone: e.target.value })}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">Preferred City</label>
                  <input
                    type="text"
                    value={profile.city}
                    onChange={(e) => updateProfile({ city: e.target.value })}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => notify('Profile details saved.', 'success')}
                className="bg-[#D4AF37] text-[#3B3028] font-semibold text-[13.5px] px-6 py-2.5 hover:bg-[#C19B26]"
              >
                Save Changes
              </button>
            </section>
          )}

          {accountSection === 'orders' && (
            <section className="space-y-4">
              {orders.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[#3B3028]/12 p-10 text-center space-y-3">
                  <h4 className="m-0">No orders recorded yet</h4>
                  <p className="text-[14px] text-[#6E5D50]">
                    Your completed reservations and boutique requests will appear here.
                  </p>
                  <Link
                    to="/shop"
                    className="inline-block bg-[#D4AF37] text-[#3B3028] font-semibold text-[13.5px] px-6 py-2.5"
                  >
                    Explore Jewellery
                  </Link>
                </div>
              ) : (
                orders.map((order) => (
                  <article
                    key={order.id}
                    className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#3B3028]/10">
                      <div>
                        <span className="font-bold text-[#3B3028]">Order #{order.id}</span>
                        <span className="text-[13px] text-[#6E5D50] ml-3">{order.date}</span>
                      </div>
                      <span className="text-[12.5px] font-semibold text-[#8C6B3F]">
                        {order.status}
                      </span>
                    </div>
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-[14px]">
                        <span>
                          {item.name} × {item.quantity} ({item.selectedSize})
                        </span>
                        <span className="font-semibold tabular-nums">
                          {formatInr(item.priceInr * item.quantity)}
                        </span>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-[#3B3028]/10 flex justify-between text-[14.5px] font-bold">
                      <span>{order.paymentMethod}</span>
                      <span className="tabular-nums">{formatInr(order.totalInr)}</span>
                    </div>
                  </article>
                ))
              )}
            </section>
          )}

          {accountSection === 'addresses' && (
            <section className="space-y-6">
              {addresses.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="bg-[#FFFFFF] border border-[#3B3028]/12 p-5 flex justify-between items-start gap-3"
                    >
                      <div className="text-[13.5px]">
                        <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#8C6B3F]">
                          {addr.label}
                        </div>
                        <div className="font-semibold text-[#3B3028] mt-1">{addr.fullName}</div>
                        <div className="text-[#6E5D50] mt-0.5">
                          {addr.street}, {addr.city}, {addr.state} — {addr.pincode}
                        </div>
                        {addr.phone && <div className="text-[#6E5D50] mt-0.5">{addr.phone}</div>}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAddress(addr.id)}
                        aria-label="Remove address"
                        className="text-[#6E5D50] hover:text-[#3B3028] p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <form
                onSubmit={handleAddAddress}
                className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 space-y-4"
              >
                <h4 className="m-0 inline-flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#8C6B3F]" />
                  <span>Add Delivery Address</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[13px] font-medium mb-1">Label</label>
                    <input
                      type="text"
                      value={addrLabel}
                      onChange={(e) => setAddrLabel(e.target.value)}
                      className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3 py-2 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium mb-1">Recipient Name *</label>
                    <input
                      type="text"
                      required
                      value={addrName}
                      onChange={(e) => setAddrName(e.target.value)}
                      className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3 py-2 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium mb-1">Phone</label>
                    <input
                      type="tel"
                      value={addrPhone}
                      onChange={(e) => setAddrPhone(e.target.value)}
                      className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3 py-2 text-[14px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-medium mb-1">Street Address *</label>
                  <input
                    type="text"
                    required
                    value={addrStreet}
                    onChange={(e) => setAddrStreet(e.target.value)}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3 py-2 text-[14px]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[13px] font-medium mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={addrCity}
                      onChange={(e) => setAddrCity(e.target.value)}
                      className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3 py-2 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium mb-1">State</label>
                    <input
                      type="text"
                      value={addrState}
                      onChange={(e) => setAddrState(e.target.value)}
                      className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3 py-2 text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium mb-1">Pincode *</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={addrPincode}
                      onChange={(e) => setAddrPincode(e.target.value)}
                      className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3 py-2 text-[14px]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-[#3B3028] text-[#F8F4EC] font-semibold text-[13.5px] px-6 py-2.5 hover:bg-[#8C6B3F]"
                >
                  Save Address
                </button>
              </form>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
