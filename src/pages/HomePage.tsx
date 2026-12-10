import { useState } from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Award } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LOOKBOOK_GALLERY, STUDIO_IMAGES, TESTIMONIALS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { JewelryVisual } from '../components/JewelryVisual';

type ShowcaseTab = 'best-sellers' | 'new-arrivals' | 'exclusive';

export function HomePage() {
  const {
    navigate,
    products,
    categories,
    recentlyViewed,
    subscribeNewsletter,
  } = useStore();

  const [activeTab, setActiveTab] = useState<ShowcaseTab>('best-sellers');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterNote, setNewsletterNote] = useState<string | null>(null);

  const showcasedProducts = products
    .filter((p) => {
      if (activeTab === 'best-sellers') return p.isBestSeller;
      if (activeTab === 'new-arrivals') return p.isNewArrival;
      return p.isExclusive;
    })
    .slice(0, 6);

  const recentProducts = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3);

  const featuredCategories = categories.filter((c) => c.featured).slice(0, 4);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(newsletterEmail);
    setNewsletterNote(res.message);
    if (res.ok) setNewsletterEmail('');
  };

  return (
    <main>
      {/* 1. Luxury Hero Banner */}
      <section className="relative bg-[#161412] text-[#FAF7F2] overflow-hidden">
        <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[580px] lg:min-h-[640px]">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 px-6 sm:px-10 lg:px-12 py-14 lg:py-20 flex flex-col justify-center space-y-7 z-10">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C5A059]">
              Haute Joaillerie · Paris &amp; Geneva
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-white">
              Sculpted Light in Solid 18k Gold &amp; Diamond
            </h1>
            <p className="text-base text-[#FAF7F2]/80 leading-relaxed max-w-md">
              Discover numbered atelier creations, GIA-certified bridal solitaires, and
              hand-finished Geneva dress timepieces crafted for generations.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('#/collections')}
                className="inline-flex items-center gap-2.5 bg-[#C5A059] text-[#161412] px-7 py-3.5 text-sm font-semibold hover:bg-[#D6B574] transition-colors whitespace-nowrap"
              >
                <span>Explore Collections</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('#/category/bridal-collections')}
                className="inline-flex items-center gap-2 border border-white/25 text-white px-6 py-3.5 text-sm font-medium hover:border-[#C5A059] hover:text-[#C5A059] transition-colors whitespace-nowrap"
              >
                <span>Bridal Suites</span>
              </button>
            </div>
          </div>

          {/* Right Full-Height Campaign Photography */}
          <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-full">
            <img
              src={STUDIO_IMAGES.hero}
              alt="Maison Aurélia 18k champagne gold and pavé diamond collar necklace on travertine stone"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#161412] via-[#161412]/25 to-transparent lg:via-transparent" />
            <div className="absolute bottom-6 right-6 bg-[#161412]/80 backdrop-blur-sm border border-white/15 px-4 py-3 text-right max-w-xs">
              <p className="font-serif text-lg text-white">Céleste Wave Pavé Collar</p>
              <button
                type="button"
                onClick={() => navigate('#/product/celeste-wave-pave-collar')}
                className="mt-1 text-xs text-[#C5A059] hover:underline underline-offset-4"
              >
                Discover 4.80 ct Creation →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Jewellery Collections & All 12 Categories */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-20 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E7DFD2] pb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
              Curated Salons
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#161412]">
              Featured Collections
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('#/collections')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#161412] hover:text-[#9A743B] transition-colors self-start md:self-auto"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 4 Highlight Collection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCategories.map((cat) => (
            <a
              key={cat.slug}
              href={`#/category/${cat.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`#/category/${cat.slug}`);
              }}
              className="group relative bg-white border border-[#E7DFD2] overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3EDE2]">
                <JewelryVisual
                  src={cat.heroImage}
                  alt={cat.name}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 space-y-1">
                <p className="text-xs text-[#9A743B]">{cat.subtitle}</p>
                <h3 className="font-serif text-2xl font-semibold text-[#161412] group-hover:text-[#9A743B] transition-colors">
                  {cat.name}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {/* All 12 Categories Directory */}
        <div className="bg-[#F3EDE2] border border-[#E7DFD2] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="font-serif text-2xl font-semibold text-[#161412]">
              Browse All 12 Maison Categories
            </h3>
            <span className="text-xs text-[#6F685F]">
              Select any salon to filter pieces by craft &amp; metal
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigate(`#/category/${cat.slug}`)}
                className="text-left px-4 py-3 bg-[#FAF7F2] border border-[#E7DFD2] hover:border-[#9A743B] hover:bg-white transition-colors"
              >
                <span className="block text-sm font-medium text-[#161412] truncate">
                  {cat.name}
                </span>
                <span className="block text-[11px] text-[#6F685F] truncate mt-0.5">
                  Explore →
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Best-Selling, New Arrivals & Exclusive Creations */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E7DFD2] pb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
              Signature Showcase
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#161412]">
              {activeTab === 'best-sellers'
                ? 'Best-Selling Creations'
                : activeTab === 'new-arrivals'
                  ? 'New Atelier Arrivals'
                  : 'Exclusive Editions'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter showcase creations"
            className="inline-flex items-center p-1 bg-[#F3EDE2] border border-[#E7DFD2] self-start"
          >
            {[
              { id: 'best-sellers', label: 'Best Sellers' },
              { id: 'new-arrivals', label: 'New Arrivals' },
              { id: 'exclusive', label: 'Exclusive' },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id as ShowcaseTab)}
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#161412] text-[#FAF7F2]'
                    : 'text-[#2B2723] hover:text-[#9A743B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {showcasedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Promotional Editorial Banner */}
      <section className="bg-[#161412] text-[#FAF7F2] border-y border-[#2B2723]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C5A059]">
              Private Salon Privilege
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
              Receive $250 Courtesy Credit on High Jewellery Acquisitions
            </h2>
            <p className="text-sm text-[#FAF7F2]/75">
              Apply code <span className="font-mono text-[#C5A059]">PRIVILEGE250</span> at checkout
              on creations over $2,000, or <span className="font-mono text-[#C5A059]">AURELIA10</span> for 10% welcome privilege.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('#/category/diamond-jewellery')}
              className="px-6 py-3 bg-[#C5A059] text-[#161412] text-sm font-semibold hover:bg-[#D6B574] transition-colors whitespace-nowrap"
            >
              Shop Diamond Salon
            </button>
            <button
              type="button"
              onClick={() => navigate('#/contact')}
              className="px-6 py-3 border border-white/25 text-white text-sm font-medium hover:border-[#C5A059] hover:text-[#C5A059] transition-colors whitespace-nowrap"
            >
              Book Concierge Viewing
            </button>
          </div>
        </div>
      </section>

      {/* 5. Brand Story & Craftsmanship Split */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 bg-[#F3EDE2] border border-[#E7DFD2] overflow-hidden min-h-[360px]">
            <JewelryVisual
              src={STUDIO_IMAGES.watch}
              alt="Master Swiss watchmaking and Parisian goldsmithing"
              className="h-full w-full"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 lg:pl-4">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
              Our Heritage · Est. Paris &amp; Geneva
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#161412] leading-tight">
              Quiet Architecture Forged by Master Goldsmiths
            </h2>
            <p className="text-base text-[#2B2723] leading-relaxed">
              Maison Aurélia unites Parisian high-jewellery sculpture with Swiss horological
              precision. Every 18k alloy is refined in small batches, while our diamonds are
              hand-selected for optical symmetry under north-facing atelier skylights.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 border-t border-[#E7DFD2]">
              <div className="space-y-1">
                <Award className="h-5 w-5 text-[#9A743B]" strokeWidth={1.5} />
                <p className="text-sm font-semibold text-[#161412]">GIA Certified</p>
                <p className="text-xs text-[#6F685F]">Conflict-free D–F diamonds</p>
              </div>
              <div className="space-y-1">
                <ShieldCheck className="h-5 w-5 text-[#9A743B]" strokeWidth={1.5} />
                <p className="text-sm font-semibold text-[#161412]">Lifetime Warranty</p>
                <p className="text-xs text-[#6F685F]">Annual ultrasonic &amp; prong care</p>
              </div>
              <div className="space-y-1">
                <Sparkles className="h-5 w-5 text-[#9A743B]" strokeWidth={1.5} />
                <p className="text-sm font-semibold text-[#161412]">Insured Delivery</p>
                <p className="text-xs text-[#6F685F]">30-day complimentary returns</p>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => navigate('#/about')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#161412] border-b border-[#161412] pb-1 hover:text-[#9A743B] hover:border-[#9A743B] transition-colors"
              >
                <span>Read the Maison Story</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Client Testimonials & Atelier Lookbook Gallery */}
      <section className="bg-[#F3EDE2] border-y border-[#E7DFD2] py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Testimonials */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
                Collector Voices
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#161412]">
                Trusted Across Generations
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="bg-[#FAF7F2] border border-[#E7DFD2] p-7 flex flex-col justify-between gap-6"
                >
                  <p className="font-serif text-lg italic text-[#161412] leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="border-t border-[#E7DFD2] pt-4">
                    <p className="text-sm font-semibold text-[#161412]">{item.author}</p>
                    <p className="text-xs text-[#6F685F]">
                      {item.role} · {item.city} — {item.piece}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Instagram-Style Atelier Gallery */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
                  @maisonaurelia
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#161412]">
                  Inside the Paris &amp; Geneva Salons
                </h3>
              </div>
              <span className="text-xs text-[#6F685F]">
                Select any frame to inspect the featured creation
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {LOOKBOOK_GALLERY.map((frame) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => navigate(`#/product/${frame.productSlug}`)}
                  className="group relative aspect-square overflow-hidden border border-[#E7DFD2] bg-white text-left"
                >
                  <img
                    src={frame.image}
                    alt={frame.caption}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161412]/80 via-[#161412]/20 to-transparent opacity-85 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                    <span className="text-[11px] font-medium text-[#C5A059]">{frame.tag}</span>
                    <span className="text-xs text-white line-clamp-2 mt-0.5">{frame.caption}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Recently Viewed Products (when present) */}
      {recentProducts.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-16 pb-6 space-y-6">
          <div className="flex items-center justify-between border-b border-[#E7DFD2] pb-4">
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">
              Recently Viewed Creations
            </h2>
            <button
              type="button"
              onClick={() => navigate('#/collections')}
              className="text-xs font-medium text-[#9A743B] hover:underline"
            >
              Continue Exploring
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 8. Newsletter Subscription Section */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white border border-[#E7DFD2] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
              Private Invitations
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#161412]">
              Receive Atelier Previews &amp; Numbered Editions
            </h2>
            <p className="text-sm text-[#6F685F]">
              Be the first to preview seasonal high-jewellery suites and private salon events.
            </p>
          </div>
          <form onSubmit={handleNewsletter} className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 min-w-[300px] lg:min-w-[420px]">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="your.email@domain.com"
              className="flex-1 bg-[#FAF7F2] border border-[#E7DFD2] px-4 py-3 text-sm text-[#161412] focus:outline-none focus:border-[#9A743B]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#161412] text-[#FAF7F2] text-xs font-semibold hover:bg-[#9A743B] transition-colors whitespace-nowrap"
            >
              Join Private List
            </button>
          </form>
        </div>
        {newsletterNote && (
          <p className="mt-3 text-xs text-[#9A743B] text-right">{newsletterNote}</p>
        )}
      </section>
    </main>
  );
}
