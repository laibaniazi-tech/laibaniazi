import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/security';
import { JewelryVisual } from './JewelryVisual';

export function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    products,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    cartDiscount,
    cartShipping,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    navigate,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput('');
  };

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - (cartSubtotal - cartDiscount));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-[#161412]/50 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full flex flex-col border-l border-[#E7DFD2] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E7DFD2] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#9A743B]" strokeWidth={1.75} />
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">
              Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="p-2 text-[#6F685F] hover:text-[#161412] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Shipping Notice */}
        {cart.length > 0 && (
          <div className="px-6 py-2.5 bg-[#F3EDE2] border-b border-[#E7DFD2] text-xs text-[#2B2723]">
            {remainingForFreeShipping === 0 ? (
              <span>Complimentary insured armoured courier delivery unlocked.</span>
            ) : (
              <span>
                Add <strong className="tabular-nums">{formatCurrency(remainingForFreeShipping)}</strong> more for complimentary insured courier delivery.
              </span>
            )}
          </div>
        )}

        {/* Line Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <ShoppingBag className="h-10 w-10 text-[#9A743B]/60" strokeWidth={1.25} />
              <div className="space-y-1">
                <p className="font-serif text-xl text-[#161412]">Your shopping bag is empty</p>
                <p className="text-sm text-[#6F685F]">
                  Explore our 18k gold creations, certified diamonds, and Geneva timepieces.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('#/collections');
                }}
                className="px-6 py-2.5 bg-[#161412] text-[#FAF7F2] text-xs font-medium hover:bg-[#9A743B] transition-colors"
              >
                Explore Collections
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              const unitPrice = product.discountPrice ?? product.price;

              return (
                <div
                  key={item.key}
                  className="flex gap-4 pb-5 border-b border-[#E7DFD2] last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate(`#/product/${product.slug}`);
                    }}
                    className="w-24 h-20 shrink-0 border border-[#E7DFD2] bg-white overflow-hidden"
                  >
                    <JewelryVisual
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-base font-semibold text-[#161412] truncate">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#6F685F] hover:text-red-700 transition-colors p-0.5"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#6F685F] mt-0.5">
                        {item.selectedMetal} · {item.selectedSize}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E7DFD2] bg-white">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#161412] hover:bg-[#F3EDE2]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#161412] hover:bg-[#F3EDE2]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#161412] tabular-nums">
                        {formatCurrency(unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Summary & Actions */}
        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E7DFD2] space-y-4">
            {/* Privilege Code */}
            <form onSubmit={handleApplyCoupon} className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Privilege code (e.g. AURELIA10)"
                  className="flex-1 bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-xs text-[#161412] focus:outline-none focus:border-[#9A743B]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 border border-[#161412] text-xs font-medium text-[#161412] hover:bg-[#161412] hover:text-white transition-colors whitespace-nowrap"
                >
                  Apply
                </button>
              </div>
              {couponMsg && (
                <p className={`text-xs ${couponMsg.ok ? 'text-[#9A743B]' : 'text-red-700'}`}>
                  {couponMsg.text}
                </p>
              )}
              {appliedCoupon && (
                <div className="flex items-center justify-between text-xs text-[#9A743B] pt-1">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Tag className="h-3 w-3" />
                    Code {appliedCoupon.code} applied
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="underline hover:text-[#161412]"
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-1.5 text-sm border-t border-[#F3EDE2] pt-3 tabular-nums">
              <div className="flex justify-between text-[#6F685F]">
                <span>Subtotal</span>
                <span>{formatCurrency(cartSubtotal)}</span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-[#9A743B]">
                  <span>Privilege Savings</span>
                  <span>−{formatCurrency(cartDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6F685F]">
                <span>Insured Courier</span>
                <span>{cartShipping === 0 ? 'Complimentary' : formatCurrency(cartShipping)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#161412] pt-2 border-t border-[#E7DFD2]">
                <span>Estimated Total</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('#/cart');
                }}
                className="py-3 border border-[#161412] text-xs font-medium text-[#161412] hover:bg-[#F3EDE2] transition-colors"
              >
                View Full Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('#/checkout');
                }}
                className="py-3 bg-[#161412] text-[#FAF7F2] text-xs font-medium hover:bg-[#9A743B] transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
