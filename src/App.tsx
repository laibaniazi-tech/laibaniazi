import { MessageCircle, X } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import {
  CartPage,
  CheckoutPage,
  OrderConfirmationPage,
} from './pages/CartAndCheckoutPages';
import { AccountPage, WishlistPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';
import {
  AboutPage,
  CareGuidePage,
  ContactPage,
  FaqPage,
  PrivacyPolicyPage,
  ShippingReturnsPage,
  TermsPage,
} from './pages/EditorialPages';
import type { CategorySlug } from './types/store';

function ToastRegion() {
  const { toasts, dismissToast } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 right-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center justify-between gap-3 px-4 py-3 border shadow-lg text-xs font-medium ${
            toast.tone === 'error'
              ? 'bg-red-950 text-white border-red-800'
              : 'bg-[#161412] text-[#FAF7F2] border-[#9A743B]'
          }`}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss message"
            className="text-white/70 hover:text-white shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}

function RouterView() {
  const { route, categories } = useStore();

  const rawHash = route.replace(/^#/, '') || '/';
  const [pathname, queryString] = rawHash.split('?');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const query = new URLSearchParams(queryString || '');

  if (cleanPath === '/' || cleanPath === '') {
    return <HomePage />;
  }
  if (cleanPath === '/collections') {
    return <CatalogPage initialQuery={query.get('q') || ''} />;
  }
  if (cleanPath.startsWith('/category/')) {
    const slug = cleanPath.replace('/category/', '') as CategorySlug;
    const valid = categories.some((c) => c.slug === slug);
    return <CatalogPage categorySlug={valid ? slug : undefined} />;
  }
  if (cleanPath.startsWith('/product/')) {
    const slug = cleanPath.replace('/product/', '');
    return <ProductDetailPage slug={slug} />;
  }
  if (cleanPath === '/cart') {
    return <CartPage />;
  }
  if (cleanPath === '/checkout') {
    return <CheckoutPage />;
  }
  if (cleanPath.startsWith('/order-confirmation/')) {
    const orderId = cleanPath.replace('/order-confirmation/', '');
    return <OrderConfirmationPage orderId={orderId} />;
  }
  if (cleanPath === '/wishlist') {
    return <WishlistPage />;
  }
  if (cleanPath === '/account') {
    return <AccountPage />;
  }
  if (cleanPath === '/admin') {
    return <AdminPage />;
  }
  if (cleanPath === '/care-guide') {
    return <CareGuidePage />;
  }
  if (cleanPath === '/about') {
    return <AboutPage />;
  }
  if (cleanPath === '/contact') {
    return <ContactPage />;
  }
  if (cleanPath === '/faq') {
    return <FaqPage />;
  }
  if (cleanPath === '/shipping-returns') {
    return <ShippingReturnsPage />;
  }
  if (cleanPath === '/privacy') {
    return <PrivacyPolicyPage />;
  }
  if (cleanPath === '/terms') {
    return <TermsPage />;
  }

  return <HomePage />;
}

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#161412]">
        <Header />
        <div className="flex-1">
          <RouterView />
        </div>
        <Footer />
        <CartDrawer />
        <QuickViewModal />
        <ToastRegion />

        {/* Discreet WhatsApp Private Concierge Button */}
        <a
          href="https://wa.me/33142685500?text=Hello%20Maison%20Aurelia%20Concierge"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Private Concierge"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 bg-[#161412] text-[#FAF7F2] border border-[#9A743B] px-4 py-2.5 text-xs font-medium shadow-lg hover:bg-[#9A743B] hover:text-[#161412] transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-[#C5A059]" />
          <span className="hidden sm:inline">Concierge</span>
        </a>
      </div>
    </StoreProvider>
  );
}
