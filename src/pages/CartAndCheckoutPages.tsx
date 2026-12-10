import { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Order } from '../types/store';
import { formatCurrency, formatDate } from '../utils/security';
import { JewelryVisual } from '../components/JewelryVisual';

export function CartPage() {
  const {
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
  const [couponStatus, setCouponStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const handleCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponStatus({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput('');
  };

  if (cart.length === 0) {
    return (
      <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <ShoppingBag className="h-12 w-12 text-[#9A743B] mx-auto" strokeWidth={1.25} />
        <h1 className="font-serif text-4xl font-semibold text-[#161412]">Your Shopping Bag Is Empty</h1>
        <p className="text-sm text-[#6F685F] max-w-md mx-auto">
          Discover signature gold creations, certified diamonds, and hand-crafted timepieces.
        </p>
        <button
          type="button"
          onClick={() => navigate('#/collections')}
          className="px-7 py-3 bg-[#161412] text-[#FAF7F2] text-xs font-medium hover:bg-[#9A743B] transition-colors"
        >
          Browse Collections
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-[#E7DFD2] pb-5">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
          Acquisition Summary
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#161412]">Shopping Bag</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            if (!product) return null;
            const unitPrice = product.discountPrice ?? product.price;

            return (
              <div
                key={item.key}
                className="bg-white border border-[#E7DFD2] p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
              >
                <button
                  type="button"
                  onClick={() => navigate(`#/product/${product.slug}`)}
                  className="w-28 h-24 shrink-0 border border-[#E7DFD2] overflow-hidden bg-[#F3EDE2]"
                >
                  <JewelryVisual src={product.images[0]} alt={product.name} className="h-full w-full" />
                </button>

                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-xs font-mono text-[#6F685F]">{product.sku}</p>
                  <h2 className="font-serif text-xl font-semibold text-[#161412]">
                    {product.name}
                  </h2>
                  <p className="text-xs text-[#6F685F]">
                    {item.selectedMetal} · Size {item.selectedSize}
                  </p>
                </div>

                <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="inline-flex items-center border border-[#E7DFD2]">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="p-2 hover:bg-[#F3EDE2]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-3 text-sm font-medium tabular-nums">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="p-2 hover:bg-[#F3EDE2]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right tabular-nums">
                    <p className="text-base font-semibold text-[#161412]">
                      {formatCurrency(unitPrice * item.quantity)}
                    </p>
                    <p className="text-[11px] text-[#6F685F]">{formatCurrency(unitPrice)} each</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.key)}
                    aria-label={`Remove ${product.name}`}
                    className="p-2 text-[#6F685F] hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="lg:col-span-4 bg-white border border-[#E7DFD2] p-6 space-y-5">
          <h2 className="font-serif text-2xl font-semibold text-[#161412]">Order Summary</h2>

          <form onSubmit={handleCoupon} className="space-y-2">
            <label htmlFor="cart-coupon" className="block text-xs font-medium text-[#6F685F]">
              Privilege / Discount Code
            </label>
            <div className="flex gap-2">
              <input
                id="cart-coupon"
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="AURELIA10 or PRIVILEGE250"
                className="flex-1 bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-xs focus:outline-none focus:border-[#9A743B]"
              />
              <button
                type="submit"
                className="px-4 py-2 border border-[#161412] text-xs font-medium hover:bg-[#161412] hover:text-white transition-colors"
              >
                Apply
              </button>
            </div>
            {couponStatus && (
              <p className={`text-xs ${couponStatus.ok ? 'text-[#9A743B]' : 'text-red-700'}`}>
                {couponStatus.text}
              </p>
            )}
            {appliedCoupon && (
              <div className="flex items-center justify-between text-xs text-[#9A743B]">
                <span className="inline-flex items-center gap-1">
                  <Tag className="h-3 w-3" /> {appliedCoupon.code}
                </span>
                <button type="button" onClick={removeCoupon} className="underline">
                  Remove
                </button>
              </div>
            )}
          </form>

          <div className="space-y-2 text-sm border-t border-[#E7DFD2] pt-4 tabular-nums">
            <div className="flex justify-between text-[#6F685F]">
              <span>Subtotal</span>
              <span>{formatCurrency(cartSubtotal)}</span>
            </div>
            {cartDiscount > 0 && (
              <div className="flex justify-between text-[#9A743B]">
                <span>Privilege Discount</span>
                <span>−{formatCurrency(cartDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#6F685F]">
              <span>Insured Courier Delivery</span>
              <span>{cartShipping === 0 ? 'Complimentary' : formatCurrency(cartShipping)}</span>
            </div>
            <div className="flex justify-between text-lg font-semibold text-[#161412] border-t border-[#E7DFD2] pt-3">
              <span>Total</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('#/checkout')}
            className="w-full py-3.5 bg-[#161412] text-[#FAF7F2] text-sm font-medium hover:bg-[#9A743B] transition-colors"
          >
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </main>
  );
}

export function CheckoutPage() {
  const {
    cart,
    products,
    currentCustomer,
    cartSubtotal,
    cartDiscount,
    cartShipping,
    cartTotal,
    appliedCoupon,
    placeOrder,
    navigate,
  } = useStore();

  const defaultAddr =
    currentCustomer?.addresses.find((a) => a.isDefault) || currentCustomer?.addresses[0];

  const [fullName, setFullName] = useState(defaultAddr?.fullName || currentCustomer?.fullName || '');
  const [email, setEmail] = useState(currentCustomer?.email || '');
  const [phone, setPhone] = useState(defaultAddr?.phone || currentCustomer?.phone || '');
  const [line1, setLine1] = useState(defaultAddr?.line1 || '');
  const [line2, setLine2] = useState(defaultAddr?.line2 || '');
  const [city, setCity] = useState(defaultAddr?.city || '');
  const [stateRegion, setStateRegion] = useState(defaultAddr?.state || '');
  const [postalCode, setPostalCode] = useState(defaultAddr?.postalCode || '');
  const [country, setCountry] = useState(defaultAddr?.country || 'United States');
  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('Card');
  const [formError, setFormError] = useState<string | null>(null);

  if (cart.length === 0) {
    return (
      <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-24 text-center space-y-4">
        <h1 className="font-serif text-4xl font-semibold text-[#161412]">
          No Creations Selected for Checkout
        </h1>
        <button
          type="button"
          onClick={() => navigate('#/collections')}
          className="px-6 py-3 bg-[#161412] text-[#FAF7F2] text-xs font-medium"
        >
          Explore Collections
        </button>
      </main>
    );
  }

  const applySavedAddress = (addrId: string) => {
    const found = currentCustomer?.addresses.find((a) => a.id === addrId);
    if (!found) return;
    setFullName(found.fullName);
    setPhone(found.phone);
    setLine1(found.line1);
    setLine2(found.line2 || '');
    setCity(found.city);
    setStateRegion(found.state);
    setPostalCode(found.postalCode);
    setCountry(found.country);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !line1.trim() ||
      !city.trim() ||
      !postalCode.trim() ||
      !country.trim()
    ) {
      setFormError('Please complete all required client and insured shipping fields.');
      return;
    }

    const order = placeOrder({
      customerName: fullName,
      customerEmail: email,
      customerPhone: phone,
      shippingAddress: {
        fullName,
        phone,
        line1,
        line2,
        city,
        state: stateRegion,
        postalCode,
        country,
      },
      paymentMethod,
    });
    navigate(`#/order-confirmation/${order.id}`);
  };

  return (
    <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-[#E7DFD2] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
            Insured Acquisition
          </p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-[#161412]">Checkout</h1>
        </div>
        <p className="inline-flex items-center gap-1.5 text-xs text-[#6F685F]">
          <Lock className="h-3.5 w-3.5 text-[#9A743B]" />
          <span>Interactive checkout demonstration — no live card charges are processed</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Forms */}
        <div className="lg:col-span-7 space-y-8">
          {currentCustomer && currentCustomer.addresses.length > 0 && (
            <div className="bg-[#F3EDE2] border border-[#E7DFD2] p-5 space-y-2.5">
              <p className="text-xs font-semibold text-[#161412]">
                Quick-Fill from Saved Addresses
              </p>
              <div className="flex flex-wrap gap-2">
                {currentCustomer.addresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => applySavedAddress(addr.id)}
                    className="px-3 py-1.5 bg-white border border-[#E7DFD2] text-xs font-medium hover:border-[#9A743B]"
                  >
                    {addr.label} · {addr.city}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Customer Information */}
          <section className="bg-white border border-[#E7DFD2] p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">
              1. Client Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Telephone (for courier signature) *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
            </div>
          </section>

          {/* Shipping Address */}
          <section className="bg-white border border-[#E7DFD2] p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">
              2. Insured Shipping Address
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Street Address *
                </label>
                <input
                  type="text"
                  required
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Suite / Residence (Optional)
                </label>
                <input
                  type="text"
                  value={line2}
                  onChange={(e) => setLine2(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  State / Region
                </label>
                <input
                  type="text"
                  value={stateRegion}
                  onChange={(e) => setStateRegion(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Postal Code *
                </label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">Country *</label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
                />
              </div>
            </div>
          </section>

          {/* Payment Method Demo */}
          <section className="bg-white border border-[#E7DFD2] p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">
              3. Settlement Preference
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['Card', 'Bank Wire', 'Private Concierge'] as Order['paymentMethod'][]).map(
                (method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`p-3.5 border text-left transition-colors ${
                      paymentMethod === method
                        ? 'border-[#161412] bg-[#161412] text-white'
                        : 'border-[#E7DFD2] bg-[#FAF7F2] text-[#161412] hover:border-[#9A743B]'
                    }`}
                  >
                    <CreditCard className="h-4 w-4 mb-2" />
                    <span className="block text-xs font-semibold">{method}</span>
                  </button>
                )
              )}
            </div>
            <p className="text-xs text-[#6F685F]">
              Demo Checkout: Submitting creates a verified local order record in your account history
              and Atelier Admin Dashboard without connecting to a payment processor.
            </p>
          </section>

          {formError && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
              {formError}
            </p>
          )}
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 bg-white border border-[#E7DFD2] p-6 sm:p-8 space-y-6 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl font-semibold text-[#161412]">Order Summary</h2>

          <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              const unitPrice = product.discountPrice ?? product.price;
              return (
                <div key={item.key} className="flex gap-3 pb-3 border-b border-[#F3EDE2]">
                  <div className="w-16 h-14 border border-[#E7DFD2] shrink-0 overflow-hidden">
                    <JewelryVisual src={product.images[0]} alt={product.name} className="h-full w-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-sm font-semibold text-[#161412] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#6F685F]">
                      {item.selectedMetal} · {item.selectedSize} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium tabular-nums text-[#161412]">
                    {formatCurrency(unitPrice * item.quantity)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="space-y-2 text-sm tabular-nums pt-2">
            <div className="flex justify-between text-[#6F685F]">
              <span>Subtotal</span>
              <span>{formatCurrency(cartSubtotal)}</span>
            </div>
            {cartDiscount > 0 && (
              <div className="flex justify-between text-[#9A743B]">
                <span>Privilege ({appliedCoupon?.code})</span>
                <span>−{formatCurrency(cartDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#6F685F]">
              <span>Insured Courier</span>
              <span>{cartShipping === 0 ? 'Complimentary' : formatCurrency(cartShipping)}</span>
            </div>
            <div className="flex justify-between text-lg font-semibold text-[#161412] border-t border-[#E7DFD2] pt-3">
              <span>Total</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#161412] text-[#FAF7F2] text-sm font-semibold hover:bg-[#9A743B] transition-colors"
          >
            Confirm Acquisition · {formatCurrency(cartTotal)}
          </button>

          <p className="flex items-center justify-center gap-2 text-xs text-[#6F685F]">
            <ShieldCheck className="h-4 w-4 text-[#9A743B]" />
            <span>30-day insured return guarantee &amp; GIA certification</span>
          </p>
        </aside>
      </form>
    </main>
  );
}

export function OrderConfirmationPage({ orderId }: { orderId: string }) {
  const { orders, navigate } = useStore();
  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) {
    return (
      <main className="mx-auto max-w-[1320px] px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-3xl text-[#161412]">Order Record Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('#/')}
          className="px-6 py-3 bg-[#161412] text-white text-xs font-medium"
        >
          Return Home
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-16 space-y-8">
      <div className="bg-white border border-[#E7DFD2] p-8 sm:p-10 space-y-6">
        <div className="flex items-start gap-4 border-b border-[#E7DFD2] pb-6">
          <CheckCircle2 className="h-8 w-8 text-[#9A743B] shrink-0 mt-1" />
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
              Order Confirmed
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#161412]">
              Thank You, {order.customerName}
            </h1>
            <p className="text-sm text-[#6F685F]">
              Order <span className="font-mono text-[#161412]">{order.orderNumber}</span> placed on{' '}
              {formatDate(order.createdAt)} · Status: <strong>{order.status}</strong>
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="font-serif text-xl font-semibold text-[#161412]">Acquired Creations</h2>
          {order.items.map((item, idx) => (
            <div
              key={`${item.productId}-${idx}`}
              className="flex items-center justify-between gap-4 py-2 border-b border-[#F3EDE2]"
            >
              <div>
                <p className="text-sm font-medium text-[#161412]">{item.name}</p>
                <p className="text-xs text-[#6F685F]">
                  {item.selectedMetal} · {item.selectedSize} · Qty {item.quantity}
                </p>
              </div>
              <span className="text-sm font-semibold tabular-nums">
                {formatCurrency(item.unitPrice * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F685F] mb-1">
              Insured Destination
            </p>
            <p className="text-[#161412]">{order.shippingAddress.fullName}</p>
            <p className="text-[#6F685F]">{order.shippingAddress.line1}</p>
            <p className="text-[#6F685F]">
              {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
              {order.shippingAddress.postalCode}
            </p>
            <p className="text-[#6F685F]">{order.shippingAddress.country}</p>
          </div>

          <div className="space-y-1.5 tabular-nums">
            <div className="flex justify-between text-[#6F685F]">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-[#9A743B]">
                <span>Privilege ({order.discountCode})</span>
                <span>−{formatCurrency(order.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#6F685F]">
              <span>Insured Courier</span>
              <span>{order.shippingFee === 0 ? 'Complimentary' : formatCurrency(order.shippingFee)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold text-[#161412] pt-2 border-t border-[#E7DFD2]">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('#/collections')}
            className="px-6 py-3 bg-[#161412] text-[#FAF7F2] text-xs font-medium hover:bg-[#9A743B] transition-colors"
          >
            Continue Exploring
          </button>
          <button
            type="button"
            onClick={() => navigate('#/account')}
            className="px-6 py-3 border border-[#161412] text-[#161412] text-xs font-medium hover:bg-[#F3EDE2] transition-colors"
          >
            View Order History
          </button>
        </div>
      </div>
    </main>
  );
}
