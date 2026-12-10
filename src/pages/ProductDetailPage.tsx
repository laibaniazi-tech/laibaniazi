import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
  ZoomIn,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { MetalType } from '../types/store';
import { formatCurrency, formatDate } from '../utils/security';
import { JewelryVisual } from '../components/JewelryVisual';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  slug: string;
}

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const {
    products,
    reviews,
    wishlist,
    toggleWishlist,
    addToCart,
    markRecentlyViewed,
    navigate,
    addReview,
    currentCustomer,
  } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug) || null,
    [products, slug]
  );

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [lensPos, setLensPos] = useState<{ x: number; y: number } | null>(null);
  const [selectedMetal, setSelectedMetal] = useState<MetalType>('18k Yellow Gold');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeInfoTab, setActiveInfoTab] = useState<'specs' | 'delivery' | 'returns'>('specs');

  // Review form state
  const [reviewName, setReviewName] = useState(currentCustomer?.fullName || '');
  const [reviewLocation, setReviewLocation] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    if (product) {
      setActiveImgIdx(0);
      setSelectedMetal(product.defaultMetal);
      setSelectedSize(product.defaultSize);
      setQuantity(1);
      markRecentlyViewed(product.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  if (!product) {
    return (
      <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-24 text-center space-y-4">
        <h1 className="font-serif text-4xl font-semibold text-[#161412]">
          Creation Not Found
        </h1>
        <p className="text-sm text-[#6F685F]">
          This piece may have moved to our private archive.
        </p>
        <button
          type="button"
          onClick={() => navigate('#/collections')}
          className="px-6 py-3 bg-[#161412] text-[#FAF7F2] text-xs font-medium"
        >
          Return to Collections
        </button>
      </main>
    );
  }

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.primaryCategory === product.primaryCategory ||
          p.categories.some((c) => product.categories.includes(c)))
    )
    .slice(0, 3);

  const isWishlisted = wishlist.includes(product.id);
  const activeImage = product.images[activeImgIdx] || product.images[0];
  const unitPrice = product.discountPrice ?? product.price;

  const handleBuyNow = () => {
    addToCart(product.id, selectedMetal, selectedSize, quantity, false);
    navigate('#/checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewTitle.trim() || !reviewComment.trim()) return;
    addReview({
      productId: product.id,
      authorName: reviewName.trim(),
      location: reviewLocation.trim() || 'Private Client',
      rating: reviewRating,
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
    });
    setReviewTitle('');
    setReviewComment('');
  };

  return (
    <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#6F685F] flex flex-wrap items-center gap-2">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigate('#/');
          }}
          className="hover:text-[#161412]"
        >
          Maison Aurélia
        </a>
        <span>/</span>
        <a
          href={`#/category/${product.primaryCategory}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`#/category/${product.primaryCategory}`);
          }}
          className="hover:text-[#161412] capitalize"
        >
          {product.primaryCategory.replace(/-/g, ' ')}
        </a>
        <span>/</span>
        <span className="text-[#161412] font-medium">{product.name}</span>
      </nav>

      {/* Contiguous Purchase Module (Sticky Gallery Left, Purchase Controls Right) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Multi-Image Gallery & Zoom */}
        <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-4">
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setLensPos({ x, y });
            }}
            onMouseLeave={() => setLensPos(null)}
            onClick={() => setZoomOpen(true)}
            className="relative aspect-[4/3] w-full overflow-hidden border border-[#E7DFD2] bg-white cursor-zoom-in group"
          >
            <div
              className="h-full w-full transition-transform duration-200"
              style={
                lensPos && !activeImage.startsWith('svg:')
                  ? {
                      transform: 'scale(1.65)',
                      transformOrigin: `${lensPos.x}% ${lensPos.y}%`,
                    }
                  : undefined
              }
            >
              <JewelryVisual src={activeImage} alt={product.name} className="h-full w-full" />
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomOpen(true);
              }}
              aria-label="Open full-screen zoom gallery"
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-white/95 border border-[#E7DFD2] px-3 py-1.5 text-xs font-medium text-[#161412] shadow-sm hover:bg-[#161412] hover:text-white transition-colors"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>Inspect Macro</span>
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {product.images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                className={`aspect-[4/3] border overflow-hidden bg-white transition-all ${
                  activeImgIdx === idx
                    ? 'border-[#161412] ring-1 ring-[#161412]'
                    : 'border-[#E7DFD2] opacity-75 hover:opacity-100'
                }`}
              >
                <JewelryVisual
                  src={img}
                  alt={`${product.name} gallery ${idx + 1}`}
                  className="h-full w-full"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 space-y-7 bg-white border border-[#E7DFD2] p-6 sm:p-8">
          <div className="space-y-2 border-b border-[#F3EDE2] pb-5">
            <div className="flex items-center justify-between text-xs text-[#6F685F]">
              <span className="font-mono">{product.sku}</span>
              <span className="inline-flex items-center gap-1 text-[#161412] tabular-nums">
                <Star className="h-3.5 w-3.5 text-[#9A743B]" fill="#9A743B" />
                {product.rating.toFixed(1)} · {product.reviewCount} reviews
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#161412] leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-[#6F685F]">{product.subtitle}</p>

            <div className="pt-2 tabular-nums">
              {product.discountPrice ? (
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-semibold text-[#161412]">
                    {formatCurrency(product.discountPrice)}
                  </span>
                  <span className="text-sm text-[#6F685F] line-through">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="text-xs font-medium text-[#9A743B]">
                    Save {formatCurrency(product.price - product.discountPrice)}
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-semibold text-[#161412]">
                  {formatCurrency(unitPrice)}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-[#2B2723] leading-relaxed">{product.description}</p>

          {/* Metal Selection */}
          <div className="space-y-2.5">
            <span className="block text-xs font-medium text-[#6F685F]">
              Precious Metal: <strong className="text-[#161412]">{selectedMetal}</strong>
            </span>
            <div className="flex flex-wrap gap-2">
              {product.metalOptions.map((metal) => (
                <button
                  key={metal}
                  type="button"
                  onClick={() => setSelectedMetal(metal)}
                  className={`px-3.5 py-2 text-xs border transition-colors whitespace-nowrap ${
                    selectedMetal === metal
                      ? 'bg-[#161412] text-[#FAF7F2] border-[#161412]'
                      : 'bg-[#FAF7F2] text-[#161412] border-[#E7DFD2] hover:border-[#9A743B]'
                  }`}
                >
                  {metal}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-2.5">
            <span className="block text-xs font-medium text-[#6F685F]">
              Available Size: <strong className="text-[#161412]">{selectedSize}</strong>
            </span>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`px-3.5 py-2 text-xs border transition-colors whitespace-nowrap ${
                    selectedSize === size
                      ? 'bg-[#161412] text-[#FAF7F2] border-[#161412]'
                      : 'bg-[#FAF7F2] text-[#161412] border-[#E7DFD2] hover:border-[#9A743B]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Availability */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-[#6F685F]">Quantity</span>
              <div className="inline-flex items-center border border-[#E7DFD2]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-[#161412] hover:bg-[#F3EDE2]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-4 text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))}
                  aria-label="Increase quantity"
                  className="p-2 text-[#161412] hover:bg-[#F3EDE2]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <span className="text-xs text-[#6F685F] tabular-nums">
              {product.stock > 0
                ? `${product.stock} in atelier vault`
                : 'Currently reserved'}
            </span>
          </div>

          {/* Primary Purchase Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => addToCart(product.id, selectedMetal, selectedSize, quantity, true)}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#161412] text-[#FAF7F2] py-3.5 px-6 text-sm font-medium hover:bg-[#9A743B] disabled:bg-[#E7DFD2] disabled:text-[#6F685F] transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{product.stock > 0 ? 'Add to Shopping Bag' : 'Out of Stock'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
                className={`px-4 border transition-colors ${
                  isWishlisted
                    ? 'bg-[#161412] text-[#C5A059] border-[#161412]'
                    : 'bg-white text-[#161412] border-[#E7DFD2] hover:border-[#161412]'
                }`}
              >
                <Heart className="h-4 w-4" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={handleBuyNow}
              className="w-full py-3.5 border border-[#161412] text-sm font-medium text-[#161412] hover:bg-[#F3EDE2] disabled:opacity-50 transition-colors"
            >
              Buy Now — Express Insured Checkout
            </button>
          </div>

          {/* Specifications, Delivery & Returns Tabs */}
          <div className="pt-4 border-t border-[#E7DFD2]">
            <div className="flex border-b border-[#E7DFD2] gap-6 text-xs font-medium">
              {[
                { id: 'specs', label: 'Specifications' },
                { id: 'delivery', label: 'Delivery' },
                { id: 'returns', label: 'Returns' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveInfoTab(t.id as typeof activeInfoTab)}
                  className={`pb-2.5 border-b-2 transition-colors whitespace-nowrap ${
                    activeInfoTab === t.id
                      ? 'border-[#161412] text-[#161412]'
                      : 'border-transparent text-[#6F685F] hover:text-[#161412]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="pt-4 text-xs text-[#2B2723] leading-relaxed">
              {activeInfoTab === 'specs' && (
                <div className="space-y-2.5">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex justify-between gap-4 py-1.5 border-b border-[#F3EDE2]"
                    >
                      <span className="text-[#6F685F]">{spec.label}</span>
                      <span className="font-medium text-[#161412] text-right">{spec.value}</span>
                    </div>
                  ))}
                  <p className="pt-2 text-[#6F685F] italic">{product.craftsmanship}</p>
                </div>
              )}

              {activeInfoTab === 'delivery' && (
                <div className="space-y-2.5">
                  <p className="flex items-start gap-2">
                    <Truck className="h-4 w-4 text-[#9A743B] shrink-0 mt-0.5" />
                    <span>
                      <strong>Complimentary Insured Courier</strong> on acquisitions over $1,500.
                      Dispatched within 24–48 business hours with adult signature confirmation.
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#9A743B] shrink-0 mt-0.5" />
                    <span>
                      Delivered in our signature ivory presentation coffret with numbered dossier
                      and appraisal certificate.
                    </span>
                  </p>
                </div>
              )}

              {activeInfoTab === 'returns' && (
                <div className="space-y-2.5">
                  <p className="flex items-start gap-2">
                    <RotateCcw className="h-4 w-4 text-[#9A743B] shrink-0 mt-0.5" />
                    <span>
                      <strong>30-Day Insured Returns &amp; Exchanges:</strong> Unworn creations
                      with intact security seals may be returned via complimentary insured pickup.
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#9A743B] shrink-0 mt-0.5" />
                    <span>
                      Includes complimentary first-year ring resizing and lifetime annual ultrasonic
                      atelier care.
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="border-t border-[#E7DFD2] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
              Client Impressions
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#161412]">
              Reviews &amp; Appraisals
            </h2>
            <p className="mt-1 text-sm text-[#6F685F] tabular-nums">
              {product.rating.toFixed(1)} out of 5 stars based on {product.reviewCount} appraisals
            </p>
          </div>

          <form
            onSubmit={handleReviewSubmit}
            className="bg-white border border-[#E7DFD2] p-6 space-y-4"
          >
            <h3 className="font-serif text-xl font-semibold text-[#161412]">
              Share Your Experience
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                placeholder="Your name"
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm focus:outline-none focus:border-[#9A743B]"
              />
              <input
                type="text"
                value={reviewLocation}
                onChange={(e) => setReviewLocation(e.target.value)}
                placeholder="City (optional)"
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm focus:outline-none focus:border-[#9A743B]"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#6F685F]">Rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setReviewRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-0.5"
                >
                  <Star
                    className="h-4 w-4 text-[#9A743B]"
                    fill={star <= reviewRating ? '#9A743B' : 'none'}
                  />
                </button>
              ))}
            </div>

            <input
              type="text"
              required
              value={reviewTitle}
              onChange={(e) => setReviewTitle(e.target.value)}
              placeholder="Headline of your review"
              className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm focus:outline-none focus:border-[#9A743B]"
            />
            <textarea
              required
              rows={3}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Describe craftsmanship, fit, or finish..."
              className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm focus:outline-none focus:border-[#9A743B]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#161412] text-[#FAF7F2] text-xs font-medium hover:bg-[#9A743B] transition-colors"
            >
              Publish Review
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {productReviews.length === 0 ? (
            <div className="bg-white border border-[#E7DFD2] p-8 text-sm text-[#6F685F]">
              Be the first collector to record an impression for {product.name}.
            </div>
          ) : (
            productReviews.map((rev) => (
              <article key={rev.id} className="bg-white border border-[#E7DFD2] p-6 space-y-2.5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 text-[#9A743B]" fill="#9A743B" />
                    ))}
                  </div>
                  <span className="text-xs text-[#6F685F]">{formatDate(rev.createdAt)}</span>
                </div>
                <h4 className="font-serif text-xl font-semibold text-[#161412]">{rev.title}</h4>
                <p className="text-sm text-[#2B2723] leading-relaxed">{rev.comment}</p>
                <p className="text-xs text-[#6F685F] pt-1">
                  {rev.authorName} · {rev.location}
                  {rev.verifiedPurchase ? ' · Verified Collector' : ''}
                </p>
              </article>
            ))
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#E7DFD2] pt-14 space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
                Complementary Pairings
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#161412]">
                Related Creations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate(`#/category/${product.primaryCategory}`)}
              className="text-xs font-medium text-[#161412] underline underline-offset-4 hover:text-[#9A743B]"
            >
              View All in Category
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Full-Screen Zoom Lightbox */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Macro gallery inspection"
          className="fixed inset-0 z-50 bg-[#161412]/90 flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom modal"
            className="absolute top-6 right-6 h-10 w-10 flex items-center justify-center bg-white text-[#161412]"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="max-w-4xl w-full bg-white p-2 border border-[#E7DFD2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <JewelryVisual src={activeImage} alt={product.name} className="h-full w-full" />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
