import { useState } from 'react';
import {
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  Trash2,
  User,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, formatDate } from '../utils/security';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { products, wishlist, navigate } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 space-y-10 min-h-[65vh]">
      <div className="border-b border-[#E7DFD2] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
            Curated Selections
          </p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-[#161412]">Your Wishlist</h1>
        </div>
        <span className="text-xs text-[#6F685F] tabular-nums">
          {savedProducts.length} saved creation{savedProducts.length === 1 ? '' : 's'}
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="bg-white border border-[#E7DFD2] p-12 text-center space-y-4">
          <Heart className="h-10 w-10 text-[#9A743B]/60 mx-auto" strokeWidth={1.25} />
          <h2 className="font-serif text-2xl text-[#161412]">No Saved Creations Yet</h2>
          <p className="text-sm text-[#6F685F]">
            Tap the heart icon on any piece to curate your personal collection.
          </p>
          <button
            type="button"
            onClick={() => navigate('#/collections')}
            className="px-6 py-3 bg-[#161412] text-[#FAF7F2] text-xs font-medium hover:bg-[#9A743B] transition-colors"
          >
            Explore Collections
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export function AccountPage() {
  const {
    currentCustomer,
    registerCustomer,
    loginCustomer,
    logoutCustomer,
    updateCustomerProfile,
    saveCustomerAddress,
    deleteCustomerAddress,
    orders,
    products,
    wishlist,
    navigate,
  } = useStore();

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'addresses'>(
    'profile'
  );

  // Profile edit state
  const [editName, setEditName] = useState(currentCustomer?.fullName || '');
  const [editPhone, setEditPhone] = useState(currentCustomer?.phone || '');

  // Address form state
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('Residence');
  const [addrName, setAddrName] = useState('');
  const [addrPhone, setAddrPhone] = useState('');
  const [addrLine1, setAddrLine1] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrZip, setAddrZip] = useState('');
  const [addrCountry, setAddrCountry] = useState('United States');
  const [addrDefault, setAddrDefault] = useState(true);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await loginCustomer(loginEmail, loginPassword);
    if (!res.ok) setAuthError(res.message);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await registerCustomer({
      fullName: regName,
      email: regEmail,
      phone: regPhone,
      password: regPassword,
    });
    if (!res.ok) setAuthError(res.message);
  };

  if (!currentCustomer) {
    return (
      <main className="mx-auto max-w-xl px-4 sm:px-6 py-16 space-y-6">
        <div className="bg-[#F3EDE2] border border-[#E7DFD2] p-4 text-xs text-[#2B2723]">
          <strong>Local Client Demo Mode:</strong> Accounts, orders, and addresses are stored
          securely in your browser. Connecting a cloud database and authentication provider is
          required for cross-device production sync.
        </div>

        <div className="bg-white border border-[#E7DFD2] p-8 space-y-6">
          <div className="flex border-b border-[#E7DFD2] gap-6">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setAuthError(null);
              }}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                authMode === 'login'
                  ? 'border-[#161412] text-[#161412]'
                  : 'border-transparent text-[#6F685F]'
              }`}
            >
              Client Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setAuthError(null);
              }}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                authMode === 'register'
                  ? 'border-[#161412] text-[#161412]'
                  : 'border-transparent text-[#6F685F]'
              }`}
            >
              Create Account
            </button>
          </div>

          {authMode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-[#161412]">
                  Welcome Back
                </h1>
                <p className="text-sm text-[#6F685F] mt-1">
                  Sign in to view your acquisitions, saved addresses, and private wishlist.
                </p>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              {authError && <p className="text-xs text-red-700">{authError}</p>}
              <button
                type="submit"
                className="w-full py-3 bg-[#161412] text-[#FAF7F2] text-sm font-medium hover:bg-[#9A743B] transition-colors"
              >
                Sign In
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-[#161412]">
                  Join Maison Aurélia
                </h1>
                <p className="text-sm text-[#6F685F] mt-1">
                  Register a client dossier for express insured checkout and lifetime care tracking.
                </p>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#6F685F] mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6F685F] mb-1">
                    Telephone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Password (min. 6 characters) *
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              {authError && <p className="text-xs text-red-700">{authError}</p>}
              <button
                type="submit"
                className="w-full py-3 bg-[#161412] text-[#FAF7F2] text-sm font-medium hover:bg-[#9A743B] transition-colors"
              >
                Register Client Dossier
              </button>
            </form>
          )}
        </div>
      </main>
    );
  }

  const myOrders = orders.filter(
    (o) =>
      o.customerId === currentCustomer.id ||
      o.customerEmail.toLowerCase() === currentCustomer.email.toLowerCase()
  );
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    saveCustomerAddress({
      label: addrLabel || 'Residence',
      fullName: addrName || currentCustomer.fullName,
      phone: addrPhone || currentCustomer.phone,
      line1: addrLine1,
      city: addrCity,
      state: addrState,
      postalCode: addrZip,
      country: addrCountry,
      isDefault: addrDefault,
    });
    setShowAddrForm(false);
    setAddrLine1('');
    setAddrCity('');
    setAddrState('');
    setAddrZip('');
  };

  return (
    <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 space-y-8 min-h-[70vh]">
      <div className="border-b border-[#E7DFD2] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
            Client Dossier
          </p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-[#161412]">
            {currentCustomer.fullName}
          </h1>
          <p className="text-sm text-[#6F685F]">{currentCustomer.email}</p>
        </div>
        <button
          type="button"
          onClick={logoutCustomer}
          className="inline-flex items-center gap-2 px-4 py-2 border border-[#E7DFD2] bg-white text-xs font-medium text-[#161412] hover:border-[#161412] self-start"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E7DFD2] pb-4">
        {[
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'orders', label: `Order History (${myOrders.length})`, icon: Package },
          { id: 'wishlist', label: `Wishlist (${savedProducts.length})`, icon: Heart },
          {
            id: 'addresses',
            label: `Saved Addresses (${currentCustomer.addresses.length})`,
            icon: MapPin,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#161412] text-white border-[#161412]'
                  : 'bg-white text-[#161412] border-[#E7DFD2] hover:border-[#9A743B]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <section className="max-w-xl bg-white border border-[#E7DFD2] p-6 sm:p-8 space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[#161412]">Client Details</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateCustomerProfile({
                fullName: editName || currentCustomer.fullName,
                phone: editPhone || currentCustomer.phone,
              });
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-[#6F685F] mb-1">Full Name</label>
              <input
                type="text"
                defaultValue={currentCustomer.fullName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6F685F] mb-1">Telephone</label>
              <input
                type="tel"
                defaultValue={currentCustomer.phone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#161412] text-[#FAF7F2] text-xs font-medium hover:bg-[#9A743B] transition-colors"
            >
              Save Profile Changes
            </button>
          </form>
        </section>
      )}

      {/* Order History Tab */}
      {activeTab === 'orders' && (
        <section className="space-y-4">
          {myOrders.length === 0 ? (
            <div className="bg-white border border-[#E7DFD2] p-10 text-center space-y-3">
              <p className="font-serif text-2xl text-[#161412]">No Acquisitions Recorded Yet</p>
              <button
                type="button"
                onClick={() => navigate('#/collections')}
                className="px-5 py-2.5 bg-[#161412] text-white text-xs font-medium"
              >
                Explore Collections
              </button>
            </div>
          ) : (
            myOrders.map((order) => (
              <div key={order.id} className="bg-white border border-[#E7DFD2] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3EDE2] pb-3">
                  <div>
                    <p className="font-mono text-xs text-[#9A743B]">{order.orderNumber}</p>
                    <p className="text-xs text-[#6F685F]">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-[#161412]">{order.status}</p>
                    <p className="text-base font-semibold tabular-nums text-[#161412]">
                      {formatCurrency(order.total)}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-[#2B2723]">
                        {item.name} ({item.selectedMetal}, {item.selectedSize}) × {item.quantity}
                      </span>
                      <span className="tabular-nums font-medium">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </section>
      )}

      {/* Wishlist Tab */}
      {activeTab === 'wishlist' && (
        <section>
          {savedProducts.length === 0 ? (
            <div className="bg-white border border-[#E7DFD2] p-10 text-center text-sm text-[#6F685F]">
              Your wishlist is currently empty.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {savedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Saved Addresses Tab */}
      {activeTab === 'addresses' && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">
              Saved Insured Destinations
            </h2>
            <button
              type="button"
              onClick={() => setShowAddrForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#161412] text-white text-xs font-medium"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Address</span>
            </button>
          </div>

          {showAddrForm && (
            <form
              onSubmit={handleSaveAddress}
              className="bg-white border border-[#E7DFD2] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <input
                type="text"
                placeholder="Label (e.g. Residence, Office)"
                value={addrLabel}
                onChange={(e) => setAddrLabel(e.target.value)}
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Recipient Full Name"
                value={addrName}
                onChange={(e) => setAddrName(e.target.value)}
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm"
              />
              <input
                type="tel"
                placeholder="Telephone"
                value={addrPhone}
                onChange={(e) => setAddrPhone(e.target.value)}
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Street Address *"
                value={addrLine1}
                onChange={(e) => setAddrLine1(e.target.value)}
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="City *"
                value={addrCity}
                onChange={(e) => setAddrCity(e.target.value)}
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="State / Region"
                value={addrState}
                onChange={(e) => setAddrState(e.target.value)}
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Postal Code *"
                value={addrZip}
                onChange={(e) => setAddrZip(e.target.value)}
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Country *"
                value={addrCountry}
                onChange={(e) => setAddrCountry(e.target.value)}
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm"
              />
              <label className="sm:col-span-2 inline-flex items-center gap-2 text-xs text-[#2B2723]">
                <input
                  type="checkbox"
                  checked={addrDefault}
                  onChange={(e) => setAddrDefault(e.target.checked)}
                />
                <span>Set as primary default delivery address</span>
              </label>
              <div className="sm:col-span-2 flex gap-3">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#161412] text-white text-xs font-medium"
                >
                  Save Address
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddrForm(false)}
                  className="px-5 py-2.5 border border-[#E7DFD2] text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentCustomer.addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white border border-[#E7DFD2] p-5 flex justify-between items-start gap-4"
              >
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-[#161412]">
                    {addr.label} {addr.isDefault ? '· Primary' : ''}
                  </p>
                  <p className="text-[#2B2723]">{addr.fullName}</p>
                  <p className="text-xs text-[#6F685F]">{addr.line1}</p>
                  <p className="text-xs text-[#6F685F]">
                    {addr.city}, {addr.state} {addr.postalCode} · {addr.country}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteCustomerAddress(addr.id)}
                  aria-label="Delete address"
                  className="p-2 text-[#6F685F] hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
