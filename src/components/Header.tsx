import { useState } from 'react';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ChevronDown,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Header() {
  const {
    navigate,
    categories,
    cartCount,
    setIsCartOpen,
    wishlist,
    currentCustomer,
  } = useStore();

  const [bannerVisible, setBannerVisible] = useState(true);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    navigate(q ? `#/collections?q=${encodeURIComponent(q)}` : '#/collections');
  };

  const go = (path: string) => {
    setCategoriesOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E7DFD2]">
      {bannerVisible && (
        <div className="bg-[#161412] text-[#FAF7F2] px-4 h-8 flex items-center justify-between text-xs tracking-wide">
          <span className="hidden sm:inline text-[#C5A059] whitespace-nowrap shrink-0">
            Paris · Geneva
          </span>
          <p className="mx-auto text-center truncate max-w-2xl">
            Complimentary insured courier delivery over $1,500 · Use code{' '}
            <button
              type="button"
              onClick={() => go('#/collections')}
              className="underline underline-offset-2 text-[#C5A059] hover:text-white transition-colors"
            >
              AURELIA10
            </button>{' '}
            for 10% privilege
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="p-1 text-[#FAF7F2]/70 hover:text-white transition-colors shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 -ml-2 text-[#161412] hover:text-[#9A743B] transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              go('#/');
            }}
            className="font-serif text-2xl font-semibold tracking-tight text-[#161412] whitespace-nowrap shrink-0"
          >
            Maison Aurélia
          </a>
        </div>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#2B2723]"
        >
          <a
            href="#/collections"
            onClick={(e) => {
              e.preventDefault();
              go('#/collections');
            }}
            className="hover:text-[#9A743B] hover:underline underline-offset-8 decoration-[#9A743B] transition-colors whitespace-nowrap shrink-0"
          >
            Collections
          </a>

          <div
            className="relative"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCategoriesOpen((v) => !v)}
              aria-expanded={categoriesOpen}
              className="inline-flex items-center gap-1 hover:text-[#9A743B] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              <span>Categories</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {categoriesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[660px] z-50">
                <div className="bg-[#FAF7F2] border border-[#E7DFD2] shadow-xl p-6 grid grid-cols-3 gap-x-6 gap-y-3">
                  {categories.map((cat) => (
                    <a
                      key={cat.slug}
                      href={`#/category/${cat.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(`#/category/${cat.slug}`);
                      }}
                      className="group block py-1.5 border-b border-transparent hover:border-[#E7DFD2] transition-colors"
                    >
                      <span className="block text-sm font-medium text-[#161412] group-hover:text-[#9A743B] transition-colors whitespace-nowrap">
                        {cat.name}
                      </span>
                      <span className="block text-xs text-[#6F685F] truncate">
                        {cat.subtitle}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#/care-guide"
            onClick={(e) => {
              e.preventDefault();
              go('#/care-guide');
            }}
            className="hover:text-[#9A743B] hover:underline underline-offset-8 decoration-[#9A743B] transition-colors whitespace-nowrap shrink-0"
          >
            Care Guide
          </a>

          <a
            href="#/about"
            onClick={(e) => {
              e.preventDefault();
              go('#/about');
            }}
            className="hover:text-[#9A743B] hover:underline underline-offset-8 decoration-[#9A743B] transition-colors whitespace-nowrap shrink-0"
          >
            Atelier
          </a>

          <a
            href="#/account"
            onClick={(e) => {
              e.preventDefault();
              go('#/account');
            }}
            className="hover:text-[#9A743B] hover:underline underline-offset-8 decoration-[#9A743B] transition-colors whitespace-nowrap shrink-0"
          >
            {currentCustomer ? 'My Account' : 'Account'}
          </a>
        </nav>

        {/* Zone 3: Search, Wishlist & Primary Bag Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search creations"
            className="p-2 text-[#161412] hover:text-[#9A743B] transition-colors"
          >
            <Search className="h-4.5 w-4.5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => go('#/wishlist')}
            aria-label={`Wishlist (${wishlist.length})`}
            className="relative p-2 text-[#161412] hover:text-[#9A743B] transition-colors hidden sm:inline-flex items-center"
          >
            <Heart className="h-4.5 w-4.5" strokeWidth={1.75} />
            {wishlist.length > 0 && (
              <span className="ml-1 text-xs tabular-nums text-[#6F685F]">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => go('#/account')}
            aria-label="Customer account"
            className="p-2 text-[#161412] hover:text-[#9A743B] transition-colors sm:hidden"
          >
            <User className="h-4.5 w-4.5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 bg-[#161412] text-[#FAF7F2] px-4 py-2 text-xs font-medium tracking-wide hover:bg-[#2B2723] transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Expandable Inline Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#E7DFD2] bg-[#FFFFFF]">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3"
          >
            <Search className="h-4 w-4 text-[#6F685F] shrink-0" />
            <input
              type="search"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search diamonds, 18k gold rings, Swiss timepieces, or SKU..."
              className="flex-1 bg-transparent text-sm text-[#161412] placeholder-[#6F685F] focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-1.5 bg-[#161412] text-[#FAF7F2] text-xs font-medium whitespace-nowrap shrink-0 hover:bg-[#9A743B] transition-colors"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="p-1.5 text-[#6F685F] hover:text-[#161412]"
            >
              <X className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#161412]/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-[#FAF7F2] h-full overflow-y-auto p-6 flex flex-col justify-between border-r border-[#E7DFD2]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E7DFD2]">
                <span className="font-serif text-xl font-semibold text-[#161412]">
                  Maison Aurélia
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-[#161412]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSearchSubmit} className="mt-4 flex gap-2">
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search creations..."
                  className="flex-1 bg-white border border-[#E7DFD2] px-3 py-2 text-sm focus:outline-none focus:border-[#9A743B]"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-[#161412] text-white text-xs font-medium"
                >
                  Go
                </button>
              </form>

              <div className="mt-6 space-y-1">
                <p className="text-xs font-medium text-[#6F685F] pb-2">
                  Shop by Category
                </p>
                <button
                  type="button"
                  onClick={() => go('#/collections')}
                  className="block w-full text-left py-2 text-sm font-medium text-[#161412] hover:text-[#9A743B]"
                >
                  All Collections
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => go(`#/category/${cat.slug}`)}
                    className="block w-full text-left py-1.5 text-sm text-[#2B2723] hover:text-[#9A743B]"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#E7DFD2] space-y-2">
                <button
                  type="button"
                  onClick={() => go('#/wishlist')}
                  className="block w-full text-left py-1.5 text-sm text-[#161412]"
                >
                  Wishlist ({wishlist.length})
                </button>
                <button
                  type="button"
                  onClick={() => go('#/account')}
                  className="block w-full text-left py-1.5 text-sm text-[#161412]"
                >
                  {currentCustomer ? 'Client Account' : 'Sign In / Register'}
                </button>
                <button
                  type="button"
                  onClick={() => go('#/care-guide')}
                  className="block w-full text-left py-1.5 text-sm text-[#161412]"
                >
                  Jewellery Care Guide
                </button>
                <button
                  type="button"
                  onClick={() => go('#/about')}
                  className="block w-full text-left py-1.5 text-sm text-[#161412]"
                >
                  About the Maison
                </button>
                <button
                  type="button"
                  onClick={() => go('#/contact')}
                  className="block w-full text-left py-1.5 text-sm text-[#161412]"
                >
                  Contact Concierge
                </button>
                <button
                  type="button"
                  onClick={() => go('#/admin')}
                  className="block w-full text-left py-1.5 text-sm text-[#9A743B] font-medium"
                >
                  Atelier Admin Studio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
