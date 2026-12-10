import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { MessageCircle } from 'lucide-react';

export function Footer() {
  const { categories, navigate, subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(email);
    setStatusMsg(res.message);
    if (res.ok) setEmail('');
  };

  return (
    <footer className="bg-[#161412] text-[#FAF7F2] border-t border-[#2B2723]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-white">
              Maison Aurélia
            </h2>
            <p className="text-sm text-[#FAF7F2]/75 leading-relaxed max-w-sm">
              High jewellery, certified diamonds, and Geneva mechanical timepieces crafted between
              Place Vendôme and Rue du Rhône.
            </p>
            <form onSubmit={handleSubmit} className="space-y-2.5 max-w-sm">
              <label htmlFor="footer-newsletter" className="block text-xs text-[#C5A059] font-medium">
                Private Salon Dispatches
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#C5A059]"
                />
                <button
                  type="submit"
                  className="bg-[#C5A059] text-[#161412] px-5 py-2.5 text-xs font-semibold hover:bg-[#D6B574] transition-colors whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </div>
              {statusMsg && <p className="text-xs text-[#C5A059]">{statusMsg}</p>}
            </form>
          </div>

          {/* Categories Column 1 */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#C5A059]">
              Fine Jewellery
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF7F2]/75">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <a
                    href={`#/category/${cat.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`#/category/${cat.slug}`);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Column 2 */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#C5A059]">
              Specialties
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF7F2]/75">
              {categories.slice(6).map((cat) => (
                <li key={cat.slug}>
                  <a
                    href={`#/category/${cat.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`#/category/${cat.slug}`);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Services */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#C5A059]">
              Client Care
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF7F2]/75">
              <li>
                <a
                  href="#/care-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('#/care-guide');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Jewellery Care Guide
                </a>
              </li>
              <li>
                <a
                  href="#/shipping-returns"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('#/shipping-returns');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Shipping &amp; Returns
                </a>
              </li>
              <li>
                <a
                  href="#/faq"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('#/faq');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('#/contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Contact Concierge
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/33142685500"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C5A059] hover:text-white transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Salon</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Maison & Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#C5A059]">
              The Maison
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF7F2]/75">
              <li>
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('#/about');
                  }}
                  className="hover:text-white transition-colors"
                >
                  About Maison Aurélia
                </a>
              </li>
              <li>
                <a
                  href="#/account"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('#/account');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Client Account
                </a>
              </li>
              <li>
                <a
                  href="#/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('#/privacy');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('#/terms');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a
                  href="#/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('#/admin');
                  }}
                  className="text-[#C5A059] hover:text-white transition-colors font-medium"
                >
                  Atelier Admin Studio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/55">
          <p>© {new Date().getFullYear()} Maison Aurélia Paris &amp; Geneva. All rights reserved.</p>
          <p>GIA Certified Diamonds · 18k Hallmarked Gold · Insured Worldwide Delivery</p>
        </div>
      </div>
    </footer>
  );
}
