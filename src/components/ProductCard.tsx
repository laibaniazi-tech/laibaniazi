import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { formatCurrency } from '../utils/security';
import { JewelryVisual } from './JewelryVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const {
    navigate,
    wishlist,
    toggleWishlist,
    setQuickViewProduct,
    addToCart,
  } = useStore();

  const isWishlisted = wishlist.includes(product.id);
  const primaryImage = product.images[0];
  const secondaryImage =
    product.images[product.hoverImageIndex ?? 1] || product.images[0];
  const hasSecondary = secondaryImage && secondaryImage !== primaryImage;

  const statusTag = product.isExclusive
    ? 'Atelier Exclusive'
    : product.isNewArrival
      ? 'New Arrival'
      : product.discountPrice
        ? 'Private Privilege'
        : product.isBestSeller
          ? 'Signature Piece'
          : null;

  return (
    <article className="group flex flex-col bg-white border border-[#E7DFD2] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      {/* Media Frame (65-75% of card presence) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EDE2]">
        <a
          href={`#/product/${product.slug}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`#/product/${product.slug}`);
          }}
          className="block h-full w-full"
        >
          <JewelryVisual
            src={primaryImage}
            alt={product.name}
            className="h-full w-full"
            imgClassName="transition-all duration-500 group-hover:scale-[1.03]"
          />
          {hasSecondary && (
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <JewelryVisual
                src={secondaryImage}
                alt={`${product.name} alternate view`}
                className="h-full w-full"
              />
            </div>
          )}
        </a>

        {/* Action Icon Controls (Wishlist + Quick View) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className={`h-9 w-9 flex items-center justify-center border transition-colors ${
              isWishlisted
                ? 'bg-[#161412] text-[#C5A059] border-[#161412]'
                : 'bg-white/90 text-[#161412] border-[#E7DFD2] hover:bg-[#161412] hover:text-white'
            }`}
          >
            <Heart
              className="h-4 w-4"
              fill={isWishlisted ? 'currentColor' : 'none'}
              strokeWidth={1.75}
            />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="h-9 w-9 flex items-center justify-center bg-white/90 text-[#161412] border border-[#E7DFD2] hover:bg-[#161412] hover:text-white transition-colors"
          >
            <Eye className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Product Metadata & Actions */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          {/* Unboxed clean kicker metadata */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#6F685F]">
            <span className="truncate">
              {product.jewelleryType}
              {statusTag ? ` · ${statusTag}` : ''}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums text-[#161412] shrink-0">
              <Star className="h-3 w-3 text-[#9A743B]" fill="#9A743B" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="font-serif text-xl font-semibold text-[#161412] leading-snug">
            <a
              href={`#/product/${product.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`#/product/${product.slug}`);
              }}
              className="hover:text-[#9A743B] transition-colors"
            >
              {product.name}
            </a>
          </h3>

          <p className="text-xs text-[#6F685F] line-clamp-1">{product.subtitle}</p>
        </div>

        <div className="pt-3 border-t border-[#F3EDE2] flex items-center justify-between gap-3">
          <div className="tabular-nums">
            {product.discountPrice ? (
              <div className="flex items-baseline gap-2">
                <span className="text-base font-semibold text-[#161412]">
                  {formatCurrency(product.discountPrice)}
                </span>
                <span className="text-xs text-[#6F685F] line-through">
                  {formatCurrency(product.price)}
                </span>
              </div>
            ) : (
              <span className="text-base font-semibold text-[#161412]">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={() => addToCart(product.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#161412] text-[#FAF7F2] hover:bg-[#9A743B] disabled:bg-[#E7DFD2] disabled:text-[#6F685F] transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{product.stock > 0 ? 'Add to Bag' : 'Sold Out'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
