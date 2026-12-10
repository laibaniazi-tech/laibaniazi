import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_COUPONS,
  INITIAL_DEMO_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
} from '../data/catalog';
import type {
  CartItem,
  CategoryInfo,
  CategorySlug,
  Coupon,
  CustomerAccount,
  MetalType,
  Order,
  OrderStatus,
  Product,
  ProductReview,
  ShippingAddress,
} from '../types/store';
import { sha256Hex } from '../utils/security';

const STORAGE_KEYS = {
  PRODUCTS: 'ma_products_v1',
  CATEGORIES: 'ma_categories_v1',
  COUPONS: 'ma_coupons_v1',
  CART: 'ma_cart_v1',
  COUPON_CODE: 'ma_coupon_code_v1',
  WISHLIST: 'ma_wishlist_v1',
  RECENTLY_VIEWED: 'ma_recent_v1',
  CUSTOMERS: 'ma_customers_v1',
  SESSION_CUSTOMER: 'ma_session_customer_v1',
  ORDERS: 'ma_orders_v1',
  REVIEWS: 'ma_reviews_v1',
  ADMIN_PASSCODE_HASH: 'ma_admin_hash_v1',
  ADMIN_SESSION: 'ma_admin_session_v1',
  NEWSLETTER: 'ma_newsletter_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable
  }
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  route: string;
  navigate: (hashPath: string) => void;
  products: Product[];
  categories: CategoryInfo[];
  coupons: Coupon[];
  cart: CartItem[];
  appliedCouponCode: string | null;
  appliedCoupon: Coupon | null;
  cartCount: number;
  cartSubtotal: number;
  cartDiscount: number;
  cartShipping: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  wishlist: string[];
  recentlyViewed: string[];
  customers: CustomerAccount[];
  currentCustomer: CustomerAccount | null;
  orders: Order[];
  reviews: ProductReview[];
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  addToCart: (productId: string, metal?: MetalType, size?: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQty: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  toggleWishlist: (productId: string) => void;
  markRecentlyViewed: (productId: string) => void;
  registerCustomer: (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<{ ok: boolean; message: string }>;
  loginCustomer: (email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  logoutCustomer: () => void;
  updateCustomerProfile: (updates: { fullName: string; phone: string }) => void;
  saveCustomerAddress: (address: Omit<ShippingAddress, 'id'> & { id?: string }) => void;
  deleteCustomerAddress: (addressId: string) => void;
  placeOrder: (input: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: Omit<ShippingAddress, 'id' | 'label' | 'isDefault'>;
    paymentMethod: Order['paymentMethod'];
  }) => Order;
  addReview: (review: Omit<ProductReview, 'id' | 'createdAt' | 'verifiedPurchase'>) => void;
  // Admin state & actions
  hasAdminPasscode: boolean;
  isAdminAuthenticated: boolean;
  setupAdminPasscode: (passcode: string) => Promise<void>;
  loginAdminWithPasscode: (passcode: string) => Promise<boolean>;
  enterAdminDemoMode: () => void;
  logoutAdmin: () => void;
  upsertProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  updateCategory: (slug: CategorySlug, updates: Partial<CategoryInfo>) => void;
  upsertCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  subscribeNewsletter: (email: string) => { ok: boolean; message: string };
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const FREE_SHIPPING_THRESHOLD = 1500;
export const STANDARD_INSURED_SHIPPING = 45;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<string>(() => {
    if (typeof window === 'undefined') return '#/';
    return window.location.hash || '#/';
  });

  const [products, setProducts] = useState<Product[]>(() =>
    readStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [categories, setCategories] = useState<CategoryInfo[]>(() =>
    readStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES)
  );
  const [coupons, setCoupons] = useState<Coupon[]>(() =>
    readStorage(STORAGE_KEYS.COUPONS, INITIAL_COUPONS)
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.CART, []));
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.COUPON_CODE, null)
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.WISHLIST, ['prod-lumiere-solitaire', 'prod-vendome-pearl-drops'])
  );
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.RECENTLY_VIEWED, [])
  );
  const [customers, setCustomers] = useState<CustomerAccount[]>(() =>
    readStorage(STORAGE_KEYS.CUSTOMERS, [])
  );
  const [sessionCustomerId, setSessionCustomerId] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.SESSION_CUSTOMER, null)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage(STORAGE_KEYS.ORDERS, INITIAL_DEMO_ORDERS)
  );
  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    readStorage(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS)
  );
  const [adminPasscodeHash, setAdminPasscodeHash] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.ADMIN_PASSCODE_HASH, null)
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    readStorage(STORAGE_KEYS.ADMIN_SESSION, false)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash || '#/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (hashPath: string) => {
    const target = hashPath.startsWith('#') ? hashPath : `#${hashPath}`;
    if (window.location.hash !== target) {
      window.location.hash = target;
    } else {
      setRoute(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => writeStorage(STORAGE_KEYS.PRODUCTS, products), [products]);
  useEffect(() => writeStorage(STORAGE_KEYS.CATEGORIES, categories), [categories]);
  useEffect(() => writeStorage(STORAGE_KEYS.COUPONS, coupons), [coupons]);
  useEffect(() => writeStorage(STORAGE_KEYS.CART, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.COUPON_CODE, appliedCouponCode), [appliedCouponCode]);
  useEffect(() => writeStorage(STORAGE_KEYS.WISHLIST, wishlist), [wishlist]);
  useEffect(() => writeStorage(STORAGE_KEYS.RECENTLY_VIEWED, recentlyViewed), [recentlyViewed]);
  useEffect(() => writeStorage(STORAGE_KEYS.CUSTOMERS, customers), [customers]);
  useEffect(() => writeStorage(STORAGE_KEYS.SESSION_CUSTOMER, sessionCustomerId), [sessionCustomerId]);
  useEffect(() => writeStorage(STORAGE_KEYS.ORDERS, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.REVIEWS, reviews), [reviews]);
  useEffect(() => writeStorage(STORAGE_KEYS.ADMIN_PASSCODE_HASH, adminPasscodeHash), [adminPasscodeHash]);
  useEffect(() => writeStorage(STORAGE_KEYS.ADMIN_SESSION, isAdminAuthenticated), [isAdminAuthenticated]);

  const showToast = (text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const currentCustomer = useMemo(
    () => customers.find((c) => c.id === sessionCustomerId) || null,
    [customers, sessionCustomerId]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return sum;
      const unitPrice = product.discountPrice ?? product.price;
      return sum + unitPrice * item.quantity;
    }, 0);
  }, [cart, products]);

  const appliedCoupon = useMemo(() => {
    if (!appliedCouponCode) return null;
    const found = coupons.find(
      (c) => c.code.toUpperCase() === appliedCouponCode.toUpperCase() && c.active
    );
    if (!found || cartSubtotal < found.minSubtotal) return null;
    return found;
  }, [appliedCouponCode, coupons, cartSubtotal]);

  const cartDiscount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal <= 0) return 0;
    if (appliedCoupon.type === 'percent') {
      return Math.round((cartSubtotal * appliedCoupon.value) / 100);
    }
    return Math.min(cartSubtotal, appliedCoupon.value);
  }, [appliedCoupon, cartSubtotal]);

  const cartShipping = useMemo(() => {
    if (cartSubtotal <= 0) return 0;
    return cartSubtotal - cartDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_INSURED_SHIPPING;
  }, [cartSubtotal, cartDiscount]);

  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + cartShipping);

  const addToCart = (
    productId: string,
    metal?: MetalType,
    size?: string,
    quantity = 1,
    openDrawer = true
  ) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    if (product.stock <= 0) {
      showToast('This creation is currently reserved out of stock.', 'error');
      return;
    }
    const chosenMetal = metal ?? product.defaultMetal;
    const chosenSize = size ?? product.defaultSize;
    const key = `${productId}__${chosenMetal}__${chosenSize}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantity + quantity);
        return prev.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item));
      }
      return [
        ...prev,
        {
          key,
          productId,
          selectedMetal: chosenMetal,
          selectedSize: chosenSize,
          quantity: Math.min(product.stock, Math.max(1, quantity)),
        },
      ];
    });
    showToast(`${product.name} added to your shopping bag.`);
    if (openDrawer) setIsCartOpen(true);
  };

  const updateCartQty = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.key !== key) return item;
        const product = products.find((p) => p.id === item.productId);
        const maxStock = product?.stock ?? 99;
        return { ...item, quantity: Math.min(maxStock, quantity) };
      })
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCouponCode(null);
  };

  const applyCoupon = (code: string): { ok: boolean; message: string } => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) return { ok: false, message: 'Enter a privilege code.' };
    const found = coupons.find((c) => c.code.toUpperCase() === normalized);
    if (!found || !found.active) {
      return { ok: false, message: 'Code not recognized or no longer active.' };
    }
    if (cartSubtotal < found.minSubtotal) {
      return {
        ok: false,
        message: `Requires a minimum subtotal of $${found.minSubtotal.toLocaleString()}.`,
      };
    }
    setAppliedCouponCode(found.code);
    showToast(`Privilege code ${found.code} applied.`);
    return { ok: true, message: found.description };
  };

  const removeCoupon = () => {
    setAppliedCouponCode(null);
  };

  const toggleWishlist = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from wishlist.`, 'info');
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} to your wishlist.`);
      return [productId, ...prev];
    });
  };

  const markRecentlyViewed = (productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 6));
  };

  const registerCustomer = async ({
    fullName,
    email,
    phone,
    password,
  }: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => {
    const cleanEmail = email.trim().toLowerCase();
    if (customers.some((c) => c.email.toLowerCase() === cleanEmail)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    if (password.length < 6) {
      return { ok: false, message: 'Password must be at least 6 characters.' };
    }
    const passwordHash = await sha256Hex(`${cleanEmail}:${password}`);
    const newCustomer: CustomerAccount = {
      id: `cust-${Date.now()}`,
      fullName: fullName.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      passwordHash,
      addresses: [],
      createdAt: new Date().toISOString(),
    };
    setCustomers((prev) => [...prev, newCustomer]);
    setSessionCustomerId(newCustomer.id);
    showToast(`Welcome to Maison Aurélia, ${newCustomer.fullName}.`);
    return { ok: true, message: 'Account created.' };
  };

  const loginCustomer = async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const account = customers.find((c) => c.email.toLowerCase() === cleanEmail);
    if (!account) {
      return { ok: false, message: 'No account found with that email address.' };
    }
    const candidateHash = await sha256Hex(`${cleanEmail}:${password}`);
    if (candidateHash !== account.passwordHash) {
      return { ok: false, message: 'Incorrect password.' };
    }
    setSessionCustomerId(account.id);
    showToast(`Signed in as ${account.fullName}.`);
    return { ok: true, message: 'Signed in.' };
  };

  const logoutCustomer = () => {
    setSessionCustomerId(null);
    showToast('You have signed out.', 'info');
  };

  const updateCustomerProfile = (updates: { fullName: string; phone: string }) => {
    if (!currentCustomer) return;
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === currentCustomer.id
          ? { ...c, fullName: updates.fullName.trim(), phone: updates.phone.trim() }
          : c
      )
    );
    showToast('Client profile updated.');
  };

  const saveCustomerAddress = (address: Omit<ShippingAddress, 'id'> & { id?: string }) => {
    if (!currentCustomer) return;
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id !== currentCustomer.id) return c;
        const addrId = address.id || `addr-${Date.now()}`;
        const existingIndex = c.addresses.findIndex((a) => a.id === addrId);
        let nextAddresses: ShippingAddress[];
        if (existingIndex >= 0) {
          nextAddresses = c.addresses.map((a) =>
            a.id === addrId ? { ...address, id: addrId } : a
          );
        } else {
          nextAddresses = [...c.addresses, { ...address, id: addrId }];
        }
        if (address.isDefault || nextAddresses.length === 1) {
          nextAddresses = nextAddresses.map((a) => ({ ...a, isDefault: a.id === addrId }));
        }
        return { ...c, addresses: nextAddresses };
      })
    );
    showToast('Shipping address saved.');
  };

  const deleteCustomerAddress = (addressId: string) => {
    if (!currentCustomer) return;
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === currentCustomer.id
          ? { ...c, addresses: c.addresses.filter((a) => a.id !== addressId) }
          : c
      )
    );
    showToast('Shipping address removed.', 'info');
  };

  const placeOrder = (input: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: Omit<ShippingAddress, 'id' | 'label' | 'isDefault'>;
    paymentMethod: Order['paymentMethod'];
  }): Order => {
    const orderNumber = `MA-2026-${Math.floor(1044 + Math.random() * 8900)}`;
    const snapshotItems = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          sku: product.sku,
          name: product.name,
          image: product.images[0],
          selectedMetal: item.selectedMetal,
          selectedSize: item.selectedSize,
          quantity: item.quantity,
          unitPrice: product.discountPrice ?? product.price,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const order: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      customerId: currentCustomer?.id,
      customerEmail: input.customerEmail.trim().toLowerCase(),
      customerName: input.customerName.trim(),
      customerPhone: input.customerPhone.trim(),
      shippingAddress: input.shippingAddress,
      paymentMethod: input.paymentMethod,
      items: snapshotItems,
      subtotal: cartSubtotal,
      discountCode: appliedCoupon?.code,
      discountAmount: cartDiscount,
      shippingFee: cartShipping,
      total: cartTotal,
      status: 'Processing',
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [order, ...prev]);

    // Deduct stock cleanly
    setProducts((prev) =>
      prev.map((p) => {
        const orderedQty = snapshotItems
          .filter((i) => i.productId === p.id)
          .reduce((s, i) => s + i.quantity, 0);
        if (!orderedQty) return p;
        return { ...p, stock: Math.max(0, p.stock - orderedQty) };
      })
    );

    clearCart();
    return order;
  };

  const addReview = (review: Omit<ProductReview, 'id' | 'createdAt' | 'verifiedPurchase'>) => {
    const nextReview: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      verifiedPurchase: Boolean(currentCustomer),
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [nextReview, ...prev]);
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== review.productId) return p;
        const nextCount = p.reviewCount + 1;
        const nextRating = Number(
          (((p.rating * p.reviewCount) + review.rating) / nextCount).toFixed(1)
        );
        return { ...p, rating: nextRating, reviewCount: nextCount };
      })
    );
    showToast('Thank you. Your review has been published.');
  };

  const setupAdminPasscode = async (passcode: string) => {
    const hash = await sha256Hex(`ma-admin:${passcode.trim()}`);
    setAdminPasscodeHash(hash);
    setIsAdminAuthenticated(true);
    showToast('Atelier Admin passcode configured.');
  };

  const loginAdminWithPasscode = async (passcode: string) => {
    if (!adminPasscodeHash) return false;
    const hash = await sha256Hex(`ma-admin:${passcode.trim()}`);
    if (hash === adminPasscodeHash) {
      setIsAdminAuthenticated(true);
      showToast('Admin Atelier unlocked.');
      return true;
    }
    return false;
  };

  const enterAdminDemoMode = () => {
    setIsAdminAuthenticated(true);
    showToast('Entered Atelier Admin Demo Workspace.');
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    showToast('Signed out of Admin Atelier.', 'info');
  };

  const upsertProduct = (product: Product) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) => (p.id === product.id ? product : p));
      }
      return [product, ...prev];
    });
    showToast(`Saved ${product.name}.`);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast('Creation removed from catalog.', 'info');
  };

  const updateCategory = (slug: CategorySlug, updates: Partial<CategoryInfo>) => {
    setCategories((prev) =>
      prev.map((c) => (c.slug === slug ? { ...c, ...updates } : c))
    );
    showToast('Category updated.');
  };

  const upsertCoupon = (coupon: Coupon) => {
    setCoupons((prev) => {
      const codeUpper = coupon.code.trim().toUpperCase();
      const normalized = { ...coupon, code: codeUpper };
      const exists = prev.some((c) => c.code === codeUpper);
      if (exists) return prev.map((c) => (c.code === codeUpper ? normalized : c));
      return [normalized, ...prev];
    });
    showToast(`Privilege code ${coupon.code.toUpperCase()} saved.`);
  };

  const deleteCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
    showToast(`Coupon ${code} deleted.`, 'info');
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast(`Order status updated to ${status}.`);
  };

  const subscribeNewsletter = (email: string) => {
    const clean = email.trim().toLowerCase();
    if (!clean || !clean.includes('@')) {
      return { ok: false, message: 'Please enter a valid email address.' };
    }
    const existing = readStorage<string[]>(STORAGE_KEYS.NEWSLETTER, []);
    if (!existing.includes(clean)) {
      writeStorage(STORAGE_KEYS.NEWSLETTER, [...existing, clean]);
    }
    showToast('You are now invited to Private Salon previews.');
    return { ok: true, message: 'Subscribed to Maison Aurélia dispatches.' };
  };

  return (
    <StoreContext.Provider
      value={{
        route,
        navigate,
        products,
        categories,
        coupons,
        cart,
        appliedCouponCode,
        appliedCoupon,
        cartCount,
        cartSubtotal,
        cartDiscount,
        cartShipping,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        quickViewProduct,
        setQuickViewProduct,
        wishlist,
        recentlyViewed,
        customers,
        currentCustomer,
        orders,
        reviews,
        toasts,
        dismissToast,
        showToast,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        toggleWishlist,
        markRecentlyViewed,
        registerCustomer,
        loginCustomer,
        logoutCustomer,
        updateCustomerProfile,
        saveCustomerAddress,
        deleteCustomerAddress,
        placeOrder,
        addReview,
        hasAdminPasscode: Boolean(adminPasscodeHash),
        isAdminAuthenticated,
        setupAdminPasscode,
        loginAdminWithPasscode,
        enterAdminDemoMode,
        logoutAdmin,
        upsertProduct,
        deleteProduct,
        updateCategory,
        upsertCoupon,
        deleteCoupon,
        updateOrderStatus,
        subscribeNewsletter,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
