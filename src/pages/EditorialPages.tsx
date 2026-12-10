import { useState } from 'react';
import { ChevronDown, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FAQ_ITEMS, STUDIO_IMAGES } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function CareGuidePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 py-14 space-y-12">
      <header className="space-y-3 border-b border-[#E7DFD2] pb-6">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
          Atelier Preservation
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#161412]">
          Jewellery Care Guide
        </h1>
        <p className="text-base text-[#2B2723] leading-relaxed">
          Preserve the brilliance of your 18k gold, platinum, diamonds, South Sea pearls, and
          mechanical timepieces across generations.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          {
            title: '18k Gold & Platinum',
            text: 'Clean gently in warm water with mild neutral soap and a soft horsehair brush. Store each piece in its individual suede-lined slot to prevent micro-scratches.',
          },
          {
            title: 'GIA Diamonds & Pavé',
            text: 'Natural oils can dim diamond fire. Rinse monthly with warm distilled water and blot dry with a lint-free chamois. Visit our salons annually for prong tension checks.',
          },
          {
            title: 'South Sea Pearls',
            text: 'Apply perfume, hairspray, and skincare before fastening pearl drops. Wipe gently with a soft damp cloth after wear; never immerse pearls in ultrasonic cleaners.',
          },
          {
            title: 'Mechanical Timepieces',
            text: 'Wind manual calibres gently at the same hour daily. Avoid strong magnetic fields and schedule a water-resistance gasket inspection every 24 months.',
          },
        ].map((item) => (
          <article key={item.title} className="bg-white border border-[#E7DFD2] p-6 space-y-2.5">
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">{item.title}</h2>
            <p className="text-sm text-[#2B2723] leading-relaxed">{item.text}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

export function AboutPage() {
  const { navigate } = useStore();
  return (
    <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
            Maison Aurélia Heritage
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#161412] leading-tight">
            Parisian Sculpture Meets Swiss Precision
          </h1>
          <p className="text-base text-[#2B2723] leading-relaxed">
            Founded between Place Vendôme in Paris and Rue du Rhône in Geneva, Maison Aurélia
            creates architectural fine jewellery and ultra-thin mechanical timepieces in strictly
            numbered batches.
          </p>
          <p className="text-base text-[#2B2723] leading-relaxed">
            Every alloy is poured in-house from 100% recycled RJC-certified gold and 950 platinum,
            paired exclusively with natural Kimberley-compliant diamonds graded D–F for color.
          </p>
          <button
            type="button"
            onClick={() => navigate('#/collections')}
            className="px-6 py-3 bg-[#161412] text-[#FAF7F2] text-xs font-medium hover:bg-[#9A743B] transition-colors"
          >
            Discover the Collections
          </button>
        </div>

        <div className="lg:col-span-6 border border-[#E7DFD2] overflow-hidden bg-[#F3EDE2]">
          <img
            src={STUDIO_IMAGES.hero}
            alt="Maison Aurélia Atelier"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </main>
  );
}

export function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Private Salon Viewing');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    showToast('Your concierge inquiry has been received.');
  };

  return (
    <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div className="border-b border-[#E7DFD2] pb-6">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
          Private Concierge
        </p>
        <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-semibold text-[#161412]">
          Contact Our Salons
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E7DFD2] p-6 space-y-4 text-sm">
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">
              Paris &amp; Geneva Boutiques
            </h2>
            <p className="flex items-start gap-3 text-[#2B2723]">
              <MapPin className="h-4 w-4 text-[#9A743B] mt-1 shrink-0" />
              <span>18 Place Vendôme, 75001 Paris · Rue du Rhône 24, 1204 Geneva</span>
            </p>
            <p className="flex items-center gap-3 text-[#2B2723]">
              <Phone className="h-4 w-4 text-[#9A743B] shrink-0" />
              <span>+33 1 42 68 55 00</span>
            </p>
            <p className="flex items-center gap-3 text-[#2B2723]">
              <Mail className="h-4 w-4 text-[#9A743B] shrink-0" />
              <span>concierge@maisonaurelia.com</span>
            </p>

            <a
              href="https://wa.me/33142685500?text=Hello%20Maison%20Aurelia%20Concierge"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 bg-[#161412] text-[#FAF7F2] px-5 py-3 text-xs font-medium hover:bg-[#9A743B] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Message via WhatsApp Concierge</span>
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-[#E7DFD2] p-6 sm:p-8 space-y-4"
        >
          <h2 className="font-serif text-2xl font-semibold text-[#161412]">
            Send a Private Inquiry
          </h2>
          {sent && (
            <p className="bg-[#F3EDE2] border border-[#E7DFD2] p-3 text-xs text-[#161412]">
              Thank you. A Maison Aurélia gemologist will respond within 4 business hours.
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name *"
              className="bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address *"
              className="bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm"
            />
          </div>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm"
          >
            <option>Private Salon Viewing</option>
            <option>Bespoke Bridal &amp; Diamond Sourcing</option>
            <option>Order &amp; Insured Delivery Status</option>
            <option>Resizing &amp; Aftercare</option>
          </select>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your preferred piece, ring size, or appointment date..."
            className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-[#161412] text-[#FAF7F2] text-xs font-medium hover:bg-[#9A743B] transition-colors"
          >
            Submit Inquiry
          </button>
        </form>
      </div>
    </main>
  );
}

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-14 space-y-10">
      <header className="border-b border-[#E7DFD2] pb-6 space-y-2">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
          Client Information
        </p>
        <h1 className="font-serif text-4xl font-semibold text-[#161412]">
          Frequently Asked Questions
        </h1>
      </header>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => (
          <div key={item.q} className="bg-white border border-[#E7DFD2]">
            <button
              type="button"
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
            >
              <span className="font-serif text-xl font-semibold text-[#161412]">{item.q}</span>
              <ChevronDown
                className={`h-4 w-4 text-[#9A743B] shrink-0 transition-transform ${
                  openIdx === idx ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openIdx === idx && (
              <div className="px-6 pb-5 text-sm text-[#2B2723] leading-relaxed border-t border-[#F3EDE2] pt-3">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

export function ShippingReturnsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-14 space-y-8">
      <header className="border-b border-[#E7DFD2] pb-6 space-y-2">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
          Logistics &amp; Assurance
        </p>
        <h1 className="font-serif text-4xl font-semibold text-[#161412]">
          Shipping &amp; Returns
        </h1>
      </header>
      <div className="bg-white border border-[#E7DFD2] p-7 space-y-5 text-sm text-[#2B2723] leading-relaxed">
        <h2 className="font-serif text-2xl font-semibold text-[#161412]">
          Complimentary Insured Delivery
        </h2>
        <p>
          Acquisitions of $1,500 or more include complimentary insured courier dispatch. Orders
          below $1,500 carry a flat $45 insured transit fee. All parcels require an adult
          signature upon arrival.
        </p>
        <h2 className="font-serif text-2xl font-semibold text-[#161412] pt-2">
          30-Day Returns &amp; Exchanges
        </h2>
        <p>
          Unworn creations in original presentation coffrets with intact security seals and GIA
          dossiers may be returned within 30 calendar days of delivery for a full refund or salon
          exchange. Custom-engraved pieces are final sale unless defective.
        </p>
      </div>
    </main>
  );
}

export function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-14 space-y-8">
      <header className="border-b border-[#E7DFD2] pb-6">
        <h1 className="font-serif text-4xl font-semibold text-[#161412]">Privacy Policy</h1>
      </header>
      <div className="bg-white border border-[#E7DFD2] p-7 space-y-4 text-sm text-[#2B2723] leading-relaxed">
        <p>
          Maison Aurélia respects client discretion. In this interactive storefront demonstration,
          your shopping bag, wishlist, saved addresses, and order records are persisted locally in
          your browser’s storage and are never transmitted to external third-party servers.
        </p>
        <p>
          In production deployment with cloud authentication and payment providers, personal
          identifying details are used solely to fulfill insured deliveries, issue GIA dossiers,
          and honor warranty care.
        </p>
      </div>
    </main>
  );
}

export function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-14 space-y-8">
      <header className="border-b border-[#E7DFD2] pb-6">
        <h1 className="font-serif text-4xl font-semibold text-[#161412]">
          Terms &amp; Conditions
        </h1>
      </header>
      <div className="bg-white border border-[#E7DFD2] p-7 space-y-4 text-sm text-[#2B2723] leading-relaxed">
        <p>
          All prices are stated in USD. Natural gemstone carat weights and precious metal gram
          weights are subject to standard hand-finishing tolerances of ±0.03 ct and ±0.2 g.
        </p>
        <p>
          Purchases completed within this browser demonstration generate local confirmation
          records only without charging payment instruments.
        </p>
      </div>
    </main>
  );
}
