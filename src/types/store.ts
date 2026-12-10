export type CategorySlug =
  | 'gold-jewellery'
  | 'diamond-jewellery'
  | 'silver-jewellery'
  | 'rings'
  | 'necklaces'
  | 'earrings'
  | 'bracelets'
  | 'bangles'
  | 'wedding-jewellery'
  | 'bridal-collections'
  | 'mens-jewellery'
  | 'luxury-watches';

export type MetalType =
  | '18k Yellow Gold'
  | '18k Rose Gold'
  | '18k White Gold'
  | 'Platinum 950'
  | 'Sterling Silver 925';

export type JewelleryType =
  | 'Rings'
  | 'Necklaces'
  | 'Earrings'
  | 'Bracelets'
  | 'Bangles'
  | 'Timepieces'
  | 'Cufflinks & Chains';

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  subtitle: string;
  description: string;
  heroImage: string;
  featured: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  primaryCategory: CategorySlug;
  categories: CategorySlug[];
  jewelleryType: JewelleryType;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  hoverImageIndex?: number;
  metalOptions: MetalType[];
  defaultMetal: MetalType;
  sizes: string[];
  defaultSize: string;
  specs: ProductSpec[];
  description: string;
  craftsmanship: string;
  stock: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isExclusive?: boolean;
  createdAt: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  authorName: string;
  location: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface CartItem {
  key: string;
  productId: string;
  selectedMetal: MetalType;
  selectedSize: string;
  quantity: number;
}

export interface Coupon {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minSubtotal: number;
  description: string;
  active: boolean;
}

export interface ShippingAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface CustomerAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passwordHash: string;
  addresses: ShippingAddress[];
  createdAt: string;
}

export type OrderStatus =
  | 'Processing'
  | 'Quality Inspection'
  | 'Insured Dispatch'
  | 'Delivered'
  | 'Cancelled';

export interface OrderItemSnapshot {
  productId: string;
  sku: string;
  name: string;
  image: string;
  selectedMetal: MetalType;
  selectedSize: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId?: string;
  customerEmail: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: Omit<ShippingAddress, 'id' | 'label' | 'isDefault'>;
  paymentMethod: 'Card' | 'Bank Wire' | 'Private Concierge';
  items: OrderItemSnapshot[];
  subtotal: number;
  discountCode?: string;
  discountAmount: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface AppRoute {
  path: string;
  params: Record<string, string>;
  query: URLSearchParams;
}
