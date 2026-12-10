import { useMemo, useState } from 'react';
import {
  BarChart3,
  Boxes,
  Lock,
  LogOut,
  Package,
  Pencil,
  Plus,
  Shield,
  Tag,
  Trash2,
  Users,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STUDIO_IMAGES } from '../data/catalog';
import type {
  CategorySlug,
  Coupon,
  JewelleryType,
  MetalType,
  OrderStatus,
  Product,
} from '../types/store';
import { formatCurrency, formatDate } from '../utils/security';

type AdminTab = 'overview' | 'products' | 'categories' | 'inventory' | 'coupons' | 'orders' | 'customers';

const ORDER_STATUSES: OrderStatus[] = [
  'Processing',
  'Quality Inspection',
  'Insured Dispatch',
  'Delivered',
  'Cancelled',
];

export function AdminPage() {
  const {
    hasAdminPasscode,
    isAdminAuthenticated,
    setupAdminPasscode,
    loginAdminWithPasscode,
    enterAdminDemoMode,
    logoutAdmin,
    products,
    categories,
    coupons,
    orders,
    customers,
    upsertProduct,
    deleteProduct,
    updateCategory,
    upsertCoupon,
    deleteCoupon,
    updateOrderStatus,
  } = useStore();

  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // Product Form Modal State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productModalOpen, setProductModalOpen] = useState(false);

  // New/Edit product fields
  const [pName, setPName] = useState('');
  const [pSku, setPSku] = useState('');
  const [pSubtitle, setPSubtitle] = useState('');
  const [pCategory, setPCategory] = useState<CategorySlug>('rings');
  const [pType, setPType] = useState<JewelleryType>('Rings');
  const [pPrice, setPPrice] = useState('3200');
  const [pDiscountPrice, setPDiscountPrice] = useState('');
  const [pStock, setPStock] = useState('5');
  const [pImageKey, setPImageKey] = useState<keyof typeof STUDIO_IMAGES>('ring');
  const [pDescription, setPDescription] = useState('');

  // Coupon Form State
  const [cCode, setCCode] = useState('');
  const [cType, setCType] = useState<'percent' | 'fixed'>('percent');
  const [cValue, setCValue] = useState('15');
  const [cMin, setCMin] = useState('1000');
  const [cDesc, setCDesc] = useState('');

  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const avgOrderValue = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;

  // Derived customers directory (combining registered customers + order clients)
  const customerDirectory = useMemo(() => {
    const map = new Map<
      string,
      { name: string; email: string; phone: string; orderCount: number; spend: number }
    >();
    customers.forEach((c) => {
      map.set(c.email.toLowerCase(), {
        name: c.fullName,
        email: c.email,
        phone: c.phone,
        orderCount: 0,
        spend: 0,
      });
    });
    orders.forEach((o) => {
      const key = o.customerEmail.toLowerCase();
      const prev = map.get(key) || {
        name: o.customerName,
        email: o.customerEmail,
        phone: o.customerPhone,
        orderCount: 0,
        spend: 0,
      };
      map.set(key, {
        ...prev,
        orderCount: prev.orderCount + 1,
        spend: prev.spend + (o.status !== 'Cancelled' ? o.total : 0),
      });
    });
    return Array.from(map.values());
  }, [customers, orders]);

  const openNewProductModal = () => {
    setEditingProduct(null);
    setPName('');
    setPSku(`MA-AT-${Math.floor(1000 + Math.random() * 8999)}`);
    setPSubtitle('18k Yellow Gold & Natural Diamonds');
    setPCategory('rings');
    setPType('Rings');
    setPPrice('3500');
    setPDiscountPrice('');
    setPStock('6');
    setPImageKey('ring');
    setPDescription('');
    setProductModalOpen(true);
  };

  const openEditProductModal = (prod: Product) => {
    setEditingProduct(prod);
    setPName(prod.name);
    setPSku(prod.sku);
    setPSubtitle(prod.subtitle);
    setPCategory(prod.primaryCategory);
    setPType(prod.jewelleryType);
    setPPrice(String(prod.price));
    setPDiscountPrice(prod.discountPrice ? String(prod.discountPrice) : '');
    setPStock(String(prod.stock));
    setPDescription(prod.description);
    setProductModalOpen(true);
  };

  const handleProductSave = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(100, Number(pPrice) || 1000);
    const numericDiscount = pDiscountPrice ? Number(pDiscountPrice) : undefined;
    const numericStock = Math.max(0, Number(pStock) || 0);
    const slug =
      editingProduct?.slug ||
      pName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const nextProduct: Product = editingProduct
      ? {
          ...editingProduct,
          name: pName.trim(),
          sku: pSku.trim(),
          subtitle: pSubtitle.trim(),
          primaryCategory: pCategory,
          categories: Array.from(new Set([pCategory, ...editingProduct.categories])),
          jewelleryType: pType,
          price: numericPrice,
          discountPrice:
            numericDiscount && numericDiscount < numericPrice ? numericDiscount : undefined,
          stock: numericStock,
          description: pDescription.trim() || editingProduct.description,
        }
      : {
          id: `prod-${Date.now()}`,
          slug: `${slug}-${Date.now().toString().slice(-4)}`,
          sku: pSku.trim(),
          name: pName.trim(),
          subtitle: pSubtitle.trim(),
          primaryCategory: pCategory,
          categories: [pCategory, 'gold-jewellery'],
          jewelleryType: pType,
          price: numericPrice,
          discountPrice:
            numericDiscount && numericDiscount < numericPrice ? numericDiscount : undefined,
          rating: 5.0,
          reviewCount: 1,
          images: [STUDIO_IMAGES[pImageKey]],
          metalOptions: ['18k Yellow Gold', '18k Rose Gold', 'Platinum 950'] as MetalType[],
          defaultMetal: '18k Yellow Gold',
          sizes: ['6', '7', '8'],
          defaultSize: '6',
          specs: [
            { label: 'Hallmark', value: 'Maison Aurélia 750' },
            { label: 'Origin', value: 'Paris Atelier' },
          ],
          description:
            pDescription.trim() ||
            'Hand-finished luxury creation crafted in our Place Vendôme studio.',
          craftsmanship: 'Individually inspected by our Master Goldsmith.',
          stock: numericStock,
          isNewArrival: true,
          createdAt: new Date().toISOString(),
        };

    upsertProduct(nextProduct);
    setProductModalOpen(false);
  };

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cCode.trim()) return;
    const coupon: Coupon = {
      code: cCode.trim().toUpperCase(),
      type: cType,
      value: Math.max(1, Number(cValue) || 10),
      minSubtotal: Math.max(0, Number(cMin) || 0),
      description: cDesc.trim() || 'Atelier privilege code',
      active: true,
    };
    upsertCoupon(coupon);
    setCCode('');
    setCDesc('');
  };

  if (!isAdminAuthenticated) {
    return (
      <main className="mx-auto max-w-lg px-4 sm:px-6 py-20 space-y-6">
        <div className="bg-white border border-[#E7DFD2] p-8 space-y-6">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-[#9A743B]" />
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#9A743B]">
                Protected Role Gate
              </p>
              <h1 className="font-serif text-3xl font-semibold text-[#161412]">
                Atelier Admin Studio
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#6F685F] leading-relaxed">
            {hasAdminPasscode
              ? 'Enter your configured Atelier Admin Passcode to manage catalog inventory, orders, coupons, and clients.'
              : 'Configure a local Atelier Admin Passcode on first launch, or enter the Demo Workspace directly to preview full store operations.'}
          </p>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setAuthError(null);
              if (passcodeInput.trim().length < 4) {
                setAuthError('Passcode must be at least 4 characters.');
                return;
              }
              if (!hasAdminPasscode) {
                await setupAdminPasscode(passcodeInput);
              } else {
                const ok = await loginAdminWithPasscode(passcodeInput);
                if (!ok) setAuthError('Incorrect admin passcode.');
              }
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-[#6F685F] mb-1">
                {hasAdminPasscode ? 'Admin Passcode' : 'Claim First-Run Admin Passcode'}
              </label>
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Minimum 4 characters"
                className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#9A743B]"
              />
            </div>
            {authError && <p className="text-xs text-red-700">{authError}</p>}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 bg-[#161412] text-[#FAF7F2] text-sm font-medium hover:bg-[#9A743B] transition-colors"
            >
              <Lock className="h-4 w-4" />
              <span>{hasAdminPasscode ? 'Unlock Admin Studio' : 'Set Passcode & Enter'}</span>
            </button>
          </form>

          <div className="pt-4 border-t border-[#E7DFD2] space-y-2">
            <button
              type="button"
              onClick={enterAdminDemoMode}
              className="w-full py-2.5 border border-[#161412] text-xs font-medium text-[#161412] hover:bg-[#F3EDE2] transition-colors"
            >
              Enter Admin Demo Workspace (Evaluation Mode)
            </button>
            <p className="text-[11px] text-[#6F685F] text-center">
              Note: Server-side RBAC enforcement requires backend database &amp; auth provisioning.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 space-y-8 min-h-[75vh]">
      <div className="border-b border-[#E7DFD2] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
            Maison Operations
          </p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-[#161412]">
            Atelier Admin Dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={logoutAdmin}
          className="inline-flex items-center gap-2 px-4 py-2 border border-[#E7DFD2] bg-white text-xs font-medium text-[#161412] hover:border-[#161412] self-start"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Lock Studio</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E7DFD2] pb-4">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'products', label: `Products (${products.length})`, icon: Boxes },
          { id: 'categories', label: 'Categories', icon: Tag },
          { id: 'inventory', label: 'Inventory', icon: Boxes },
          { id: 'coupons', label: `Discounts (${coupons.length})`, icon: Tag },
          { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
          { id: 'customers', label: `Customers (${customerDirectory.length})`, icon: Users },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id as AdminTab)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                activeTab === t.id
                  ? 'bg-[#161412] text-white border-[#161412]'
                  : 'bg-white text-[#161412] border-[#E7DFD2] hover:border-[#9A743B]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* OVERVIEW */}
      {activeTab === 'overview' && (
        <section className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-[#E7DFD2] p-6 space-y-1">
              <p className="text-xs text-[#6F685F]">Total Revenue</p>
              <p className="font-serif text-3xl font-semibold tabular-nums text-[#161412]">
                {formatCurrency(totalRevenue)}
              </p>
              <p className="text-xs text-[#9A743B]">Excludes cancelled orders</p>
            </div>
            <div className="bg-white border border-[#E7DFD2] p-6 space-y-1">
              <p className="text-xs text-[#6F685F]">Total Orders</p>
              <p className="font-serif text-3xl font-semibold tabular-nums text-[#161412]">
                {orders.length}
              </p>
              <p className="text-xs text-[#6F685F]">
                Avg. Order {formatCurrency(avgOrderValue)}
              </p>
            </div>
            <div className="bg-white border border-[#E7DFD2] p-6 space-y-1">
              <p className="text-xs text-[#6F685F]">Catalog SKUs</p>
              <p className="font-serif text-3xl font-semibold tabular-nums text-[#161412]">
                {products.length}
              </p>
              <p className="text-xs text-[#6F685F]">
                Across {categories.length} salons
              </p>
            </div>
            <div className="bg-white border border-[#E7DFD2] p-6 space-y-1">
              <p className="text-xs text-[#6F685F]">Client Dossiers</p>
              <p className="font-serif text-3xl font-semibold tabular-nums text-[#161412]">
                {customerDirectory.length}
              </p>
              <p className="text-xs text-[#6F685F]">Active collectors</p>
            </div>
          </div>

          <div className="bg-white border border-[#E7DFD2] p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">
              Recent Acquisitions
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E7DFD2] text-xs text-[#6F685F]">
                    <th className="pb-3 font-medium">Order</th>
                    <th className="pb-3 font-medium">Client</th>
                    <th className="pb-3 font-medium">Date</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3EDE2]">
                  {orders.slice(0, 6).map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 font-mono text-xs">{o.orderNumber}</td>
                      <td className="py-3">{o.customerName}</td>
                      <td className="py-3 text-xs text-[#6F685F]">{formatDate(o.createdAt)}</td>
                      <td className="py-3 text-xs font-medium text-[#9A743B]">{o.status}</td>
                      <td className="py-3 text-right tabular-nums font-semibold">
                        {formatCurrency(o.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* PRODUCTS CRUD */}
      {activeTab === 'products' && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">
              Catalog Creations
            </h2>
            <button
              type="button"
              onClick={openNewProductModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#161412] text-white text-xs font-medium hover:bg-[#9A743B] transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add New Product</span>
            </button>
          </div>

          <div className="bg-white border border-[#E7DFD2] overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E7DFD2] text-xs text-[#6F685F] bg-[#FAF7F2]">
                  <th className="p-4 font-medium">SKU</th>
                  <th className="p-4 font-medium">Creation</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Price</th>
                  <th className="p-4 font-medium">Stock</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {products.map((prod) => (
                  <tr key={prod.id}>
                    <td className="p-4 font-mono text-xs text-[#6F685F]">{prod.sku}</td>
                    <td className="p-4">
                      <p className="font-medium text-[#161412]">{prod.name}</p>
                      <p className="text-xs text-[#6F685F]">{prod.subtitle}</p>
                    </td>
                    <td className="p-4 text-xs capitalize">
                      {prod.primaryCategory.replace(/-/g, ' ')}
                    </td>
                    <td className="p-4 tabular-nums">
                      {formatCurrency(prod.discountPrice ?? prod.price)}
                    </td>
                    <td className="p-4 tabular-nums">{prod.stock}</td>
                    <td className="p-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEditProductModal(prod)}
                        aria-label={`Edit ${prod.name}`}
                        className="p-2 border border-[#E7DFD2] text-[#161412] hover:border-[#161412]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(prod.id)}
                        aria-label={`Delete ${prod.name}`}
                        className="p-2 border border-[#E7DFD2] text-red-700 hover:border-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* CATEGORIES MANAGEMENT */}
      {activeTab === 'categories' && (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div key={cat.slug} className="bg-white border border-[#E7DFD2] p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#161412]">{cat.name}</h3>
                  <p className="text-xs text-[#6F685F]">{cat.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => updateCategory(cat.slug, { featured: !cat.featured })}
                  className={`px-3 py-1 text-xs border ${
                    cat.featured
                      ? 'bg-[#161412] text-[#C5A059] border-[#161412]'
                      : 'bg-[#FAF7F2] text-[#6F685F] border-[#E7DFD2]'
                  }`}
                >
                  {cat.featured ? 'Featured' : 'Standard'}
                </button>
              </div>
              <p className="text-xs text-[#2B2723] leading-relaxed">{cat.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* INVENTORY */}
      {activeTab === 'inventory' && (
        <section className="bg-white border border-[#E7DFD2] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E7DFD2] text-xs text-[#6F685F] bg-[#FAF7F2]">
                <th className="p-4 font-medium">SKU</th>
                <th className="p-4 font-medium">Product</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Vault Quantity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EDE2]">
              {products.map((prod) => (
                <tr key={prod.id}>
                  <td className="p-4 font-mono text-xs">{prod.sku}</td>
                  <td className="p-4 font-medium">{prod.name}</td>
                  <td className="p-4 text-xs">
                    {prod.stock === 0
                      ? 'Out of Stock'
                      : prod.stock <= 3
                        ? 'Low Vault Stock'
                        : 'Available'}
                  </td>
                  <td className="p-4">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          upsertProduct({ ...prod, stock: Math.max(0, prod.stock - 1) })
                        }
                        className="px-2.5 py-1 border border-[#E7DFD2] text-xs hover:bg-[#F3EDE2]"
                      >
                        −
                      </button>
                      <span className="w-8 text-center tabular-nums font-semibold">
                        {prod.stock}
                      </span>
                      <button
                        type="button"
                        onClick={() => upsertProduct({ ...prod, stock: prod.stock + 1 })}
                        className="px-2.5 py-1 border border-[#E7DFD2] text-xs hover:bg-[#F3EDE2]"
                      >
                        +
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* COUPONS */}
      {activeTab === 'coupons' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCouponSubmit}
            className="lg:col-span-4 bg-white border border-[#E7DFD2] p-6 space-y-4"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#161412]">
              Create Privilege Code
            </h2>
            <input
              type="text"
              required
              value={cCode}
              onChange={(e) => setCCode(e.target.value.toUpperCase())}
              placeholder="Code (e.g. WINTER15)"
              className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm font-mono"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={cType}
                onChange={(e) => setCType(e.target.value as 'percent' | 'fixed')}
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm"
              >
                <option value="percent">Percent (%)</option>
                <option value="fixed">Fixed ($)</option>
              </select>
              <input
                type="number"
                required
                min={1}
                value={cValue}
                onChange={(e) => setCValue(e.target.value)}
                placeholder="Value"
                className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm tabular-nums"
              />
            </div>
            <input
              type="number"
              min={0}
              value={cMin}
              onChange={(e) => setCMin(e.target.value)}
              placeholder="Min. subtotal ($)"
              className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm tabular-nums"
            />
            <input
              type="text"
              value={cDesc}
              onChange={(e) => setCDesc(e.target.value)}
              placeholder="Privilege description"
              className="w-full bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 bg-[#161412] text-white text-xs font-medium hover:bg-[#9A743B]"
            >
              Save Privilege Code
            </button>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {coupons.map((c) => (
              <div
                key={c.code}
                className="bg-white border border-[#E7DFD2] p-5 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-base font-semibold text-[#161412]">{c.code}</p>
                  <p className="text-xs text-[#6F685F]">{c.description}</p>
                  <p className="text-xs text-[#9A743B] mt-1 tabular-nums">
                    {c.type === 'percent' ? `${c.value}% off` : `${formatCurrency(c.value)} off`} ·
                    Min. {formatCurrency(c.minSubtotal)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => upsertCoupon({ ...c, active: !c.active })}
                    className={`px-3 py-1.5 text-xs border ${
                      c.active
                        ? 'bg-[#161412] text-white border-[#161412]'
                        : 'bg-[#FAF7F2] text-[#6F685F] border-[#E7DFD2]'
                    }`}
                  >
                    {c.active ? 'Active' : 'Paused'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCoupon(c.code)}
                    aria-label={`Delete ${c.code}`}
                    className="p-2 border border-[#E7DFD2] text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ORDERS */}
      {activeTab === 'orders' && (
        <section className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border border-[#E7DFD2] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3EDE2] pb-4">
                <div>
                  <p className="font-mono text-sm font-semibold text-[#161412]">
                    {order.orderNumber}
                  </p>
                  <p className="text-xs text-[#6F685F]">
                    {order.customerName} ({order.customerEmail}) · {formatDate(order.createdAt)}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-base font-semibold tabular-nums">
                    {formatCurrency(order.total)}
                  </span>
                  <select
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                    className="bg-[#FAF7F2] border border-[#E7DFD2] px-3 py-1.5 text-xs font-medium"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="text-xs text-[#2B2723] space-y-1">
                {order.items.map((item, i) => (
                  <p key={i}>
                    {item.quantity} × {item.name} ({item.selectedMetal}, {item.selectedSize}) —{' '}
                    <span className="tabular-nums">{formatCurrency(item.unitPrice)}</span>
                  </p>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* CUSTOMERS */}
      {activeTab === 'customers' && (
        <section className="bg-white border border-[#E7DFD2] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E7DFD2] text-xs text-[#6F685F] bg-[#FAF7F2]">
                <th className="p-4 font-medium">Client</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Telephone</th>
                <th className="p-4 font-medium">Orders</th>
                <th className="p-4 font-medium text-right">Lifetime Spend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EDE2]">
              {customerDirectory.map((c) => (
                <tr key={c.email}>
                  <td className="p-4 font-medium text-[#161412]">{c.name}</td>
                  <td className="p-4 text-xs text-[#6F685F]">{c.email}</td>
                  <td className="p-4 text-xs text-[#6F685F]">{c.phone}</td>
                  <td className="p-4 tabular-nums">{c.orderCount}</td>
                  <td className="p-4 text-right tabular-nums font-semibold">
                    {formatCurrency(c.spend)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* PRODUCT ADD/EDIT MODAL */}
      {productModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161412]/60"
        >
          <form
            onSubmit={handleProductSave}
            className="w-full max-w-xl bg-[#FAF7F2] border border-[#E7DFD2] p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="font-serif text-2xl font-semibold text-[#161412]">
              {editingProduct ? 'Edit Creation' : 'Add New Creation'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Creation Name *
                </label>
                <input
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  className="w-full bg-white border border-[#E7DFD2] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">SKU *</label>
                <input
                  type="text"
                  required
                  value={pSku}
                  onChange={(e) => setPSku(e.target.value)}
                  className="w-full bg-white border border-[#E7DFD2] px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Primary Category
                </label>
                <select
                  value={pCategory}
                  onChange={(e) => setPCategory(e.target.value as CategorySlug)}
                  className="w-full bg-white border border-[#E7DFD2] px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Jewellery Type
                </label>
                <select
                  value={pType}
                  onChange={(e) => setPType(e.target.value as JewelleryType)}
                  className="w-full bg-white border border-[#E7DFD2] px-3 py-2 text-sm"
                >
                  {(['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Bangles', 'Timepieces'] as JewelleryType[]).map(
                    (t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Vault Stock *
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={pStock}
                  onChange={(e) => setPStock(e.target.value)}
                  className="w-full bg-white border border-[#E7DFD2] px-3 py-2 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Retail Price ($) *
                </label>
                <input
                  type="number"
                  required
                  min={50}
                  value={pPrice}
                  onChange={(e) => setPPrice(e.target.value)}
                  className="w-full bg-white border border-[#E7DFD2] px-3 py-2 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Privilege / Sale Price (Optional)
                </label>
                <input
                  type="number"
                  min={0}
                  value={pDiscountPrice}
                  onChange={(e) => setPDiscountPrice(e.target.value)}
                  className="w-full bg-white border border-[#E7DFD2] px-3 py-2 text-sm tabular-nums"
                />
              </div>
              {!editingProduct && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#6F685F] mb-1">
                    Studio Photography Plate
                  </label>
                  <select
                    value={pImageKey}
                    onChange={(e) => setPImageKey(e.target.value as keyof typeof STUDIO_IMAGES)}
                    className="w-full bg-white border border-[#E7DFD2] px-3 py-2 text-sm"
                  >
                    <option value="ring">Solitaire Diamond Ring</option>
                    <option value="necklace">18k Gold Medallion Necklace</option>
                    <option value="earrings">Baguette &amp; Pearl Drop Earrings</option>
                    <option value="bracelet">Diamond Tennis Bracelet &amp; Cuff</option>
                    <option value="watch">Geneva Rose Gold Timepiece</option>
                    <option value="hero">High Jewellery Pavé Collar</option>
                  </select>
                </div>
              )}
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#6F685F] mb-1">Subtitle</label>
                <input
                  type="text"
                  value={pSubtitle}
                  onChange={(e) => setPSubtitle(e.target.value)}
                  className="w-full bg-white border border-[#E7DFD2] px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#6F685F] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={pDescription}
                  onChange={(e) => setPDescription(e.target.value)}
                  className="w-full bg-white border border-[#E7DFD2] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="px-5 py-2.5 border border-[#E7DFD2] bg-white text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#161412] text-white text-xs font-medium hover:bg-[#9A743B]"
              >
                Save Creation
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
