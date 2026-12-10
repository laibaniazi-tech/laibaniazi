import { useEffect, useState } from 'react';
import { Heart, ShoppingBag, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { MetalType } from '../types/store';
import { formatCurrency } from '../utils/security';
import { JewelryVisual } from './JewelryVisual';

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    wishlist,
    toggleWishlist,
    navigate,
  } = useStore();

  const [selectedMetal, setSelectedMetal] = useState<MetalType>('18k Yellow Gold');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedMetal(quickViewProduct.defaultMetal);
      setSelectedSize(quickViewProduct.defaultSize);
      setActiveImage(0);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const isWishlisted = wishlist.includes(quickViewProduct.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-[#161412]/60 backdrop-blur-xs"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="relative z-10 w-full max-w-4xl bg-[#FAF7F2] border border-[#E7DFD2] shadow-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-20 h-9 w-9 flex items-center justify-center bg-white border border-[#E7DFD2] text-[#161412] hover:bg-[#161412] hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Gallery */}
        <div className="bg-[#F3EDE2] p-6 flex flex-col justify-between gap-4">
          <div className="aspect-[4/3] w-full overflow-hidden border border-[#E7DFD2] bg-white">
            <JewelryVisual
              src={quickViewProduct.images[activeImage] || quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="h-full w-full"
            />
          </div>
          {quickViewProduct.images.length > 1 && (
            <div className="grid grid-cols-3 gap-2">
              {quickViewProduct.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[4/3] border overflow-hidden transition-all ${
                    activeImage === idx
                      ? 'border-[#161412] ring-1 ring-[#161412]'
                      : 'border-[#E7DFD2] opacity-75 hover:opacity-100'
                  }`}
                >
                  <JewelryVisual
                    src={img}
                    alt={`${quickViewProduct.name} view ${idx + 1}`}
                    className="h-full w-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#6F685F]">
              <span className="font-mono">{quickViewProduct.sku}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-[#161412] tabular-nums">
                <Star className="h-3.5 w-3.5 text-[#9A743B]" fill="#9A743B" />
                {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount} reviews)
              </span>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#161412]">
                {quickViewProduct.name}
              </h2>
              <p className="mt-1 text-sm text-[#6F685F]">{quickViewProduct.subtitle}</p>
            </div>

            <div className="tabular-nums">
              {quickViewProduct.discountPrice ? (
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-semibold text-[#161412]">
                    {formatCurrency(quickViewProduct.discountPrice)}
                  </span>
                  <span className="text-sm text-[#6F685F] line-through">
                    {formatCurrency(quickViewProduct.price)}
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-semibold text-[#161412]">
                  {formatCurrency(quickViewProduct.price)}
                </span>
              )}
            </div>

            <p className="text-sm text-[#2B2723] leading-relaxed">
              {quickViewProduct.description}
            </p>

            {/* Metal Type */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-[#6F685F]">
                Precious Metal: <strong className="text-[#161412]">{selectedMetal}</strong>
              </span>
              <div className="flex flex-wrap gap-2">
                {quickViewProduct.metalOptions.map((metal) => (
                  <button
                    key={metal}
                    type="button"
                    onClick={() => setSelectedMetal(metal)}
                    className={`px-3 py-1.5 text-xs border transition-colors whitespace-nowrap ${
                      selectedMetal === metal
                        ? 'border-[#161412] bg-[#161412] text-[#FAF7F2]'
                        : 'border-[#E7DFD2] bg-white text-[#161412] hover:border-[#9A743B]'
                    }`}
                  >
                    {metal}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-[#6F685F]">
                Size / Fit: <strong className="text-[#161412]">{selectedSize}</strong>
              </span>
              <div className="flex flex-wrap gap-2">
                {quickViewProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1.5 text-xs border transition-colors whitespace-nowrap ${
                      selectedSize === size
                        ? 'border-[#161412] bg-[#161412] text-[#FAF7F2]'
                        : 'border-[#E7DFD2] bg-white text-[#161412] hover:border-[#9A743B]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#E7DFD2]">
            <div className="flex gap-3">
              <button
                type="button"
                disabled={quickViewProduct.stock <= 0}
                onClick={() => {
                  addToCart(quickViewProduct.id, selectedMetal, selectedSize, 1, true);
                  setQuickViewProduct(null);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#161412] text-[#FAF7F2] px-6 py-3 text-sm font-medium hover:bg-[#9A743B] disabled:bg-[#E7DFD2] disabled:text-[#6F685F] transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{quickViewProduct.stock > 0 ? 'Add to Shopping Bag' : 'Sold Out'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label="Toggle wishlist"
                className={`px-4 py-3 border transition-colors ${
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
              onClick={() => {
                const slug = quickViewProduct.slug;
                setQuickViewProduct(null);
                navigate(`#/product/${slug}`);
              }}
              className="w-full py-2 text-xs font-medium text-[#161412] underline underline-offset-4 hover:text-[#9A743B] transition-colors"
            >
              View Full Specifications, Zoom Gallery &amp; Reviews
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
