import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { CategorySlug, JewelleryType, MetalType } from '../types/store';
import { ProductCard } from '../components/ProductCard';
import { formatCurrency } from '../utils/security';

const METAL_FILTERS: MetalType[] = [
  '18k Yellow Gold',
  '18k Rose Gold',
  '18k White Gold',
  'Platinum 950',
  'Sterling Silver 925',
];

const TYPE_FILTERS: JewelleryType[] = [
  'Rings',
  'Necklaces',
  'Earrings',
  'Bracelets',
  'Bangles',
  'Timepieces',
];

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'newest';

interface CatalogPageProps {
  categorySlug?: CategorySlug;
  initialQuery?: string;
}

export function CatalogPage({ categorySlug, initialQuery = '' }: CatalogPageProps) {
  const { products, categories, navigate } = useStore();

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(
    categorySlug || 'all'
  );
  const [selectedMetal, setSelectedMetal] = useState<MetalType | 'all'>('all');
  const [selectedType, setSelectedType] = useState<JewelleryType | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(30000);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(categorySlug || 'all');
  }, [categorySlug]);

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  const activeCategoryInfo = useMemo(
    () => categories.find((c) => c.slug === selectedCategory) || null,
    [categories, selectedCategory]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      const effectivePrice = p.discountPrice ?? p.price;
      if (effectivePrice > maxPrice) return false;

      if (selectedCategory !== 'all' && !p.categories.includes(selectedCategory)) {
        return false;
      }

      if (selectedMetal !== 'all' && !p.metalOptions.includes(selectedMetal)) {
        return false;
      }

      if (selectedType !== 'all' && p.jewelleryType !== selectedType) {
        return false;
      }

      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.sku} ${p.description} ${p.jewelleryType} ${p.metalOptions.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      const priceA = a.discountPrice ?? a.price;
      const priceB = b.discountPrice ?? b.price;
      if (sortBy === 'price-asc') return priceA - priceB;
      if (sortBy === 'price-desc') return priceB - priceA;
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      // Popularity: best-seller priority + reviewCount * rating
      const scoreA = (a.isBestSeller ? 500 : 0) + a.reviewCount * a.rating;
      const scoreB = (b.isBestSeller ? 500 : 0) + b.reviewCount * b.rating;
      return scoreB - scoreA;
    });
  }, [products, searchQuery, selectedCategory, selectedMetal, selectedType, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedMetal('all');
    setSelectedType('all');
    setMaxPrice(30000);
    setSortBy('popular');
    navigate('#/collections');
  };

  return (
    <main className="min-h-screen">
      {/* Category / Collections Header */}
      <section className="bg-[#F3EDE2] border-b border-[#E7DFD2]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 sm:py-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9A743B]">
              {activeCategoryInfo ? activeCategoryInfo.subtitle : 'Maison Aurélia Archive'}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#161412]">
              {activeCategoryInfo ? activeCategoryInfo.name : 'All Fine Jewellery & Timepieces'}
            </h1>
            <p className="text-sm sm:text-base text-[#2B2723] leading-relaxed">
              {activeCategoryInfo
                ? activeCategoryInfo.description
                : 'Explore every hallmarked 18k gold creation, GIA-certified diamond, and Swiss dress timepiece across our twelve Parisian salons.'}
            </p>
          </div>
          <p className="text-xs text-[#6F685F] tabular-nums shrink-0">
            Showing {filteredProducts.length} of {products.length} creations
          </p>
        </div>
      </section>

      {/* Main Layout: Sidebar Filters + Product Grid */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Toolbar: Search + Mobile Filter Trigger + Sort */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-8 border-b border-[#E7DFD2]">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-[#6F685F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by piece, gemstone, metal, or SKU..."
              className="w-full bg-white border border-[#E7DFD2] pl-10 pr-4 py-2.5 text-sm text-[#161412] focus:outline-none focus:border-[#9A743B]"
            />
          </div>

          <div className="flex items-center gap-3 justify-between sm:justify-end">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 border border-[#E7DFD2] bg-white text-xs font-medium text-[#161412]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs text-[#6F685F] whitespace-nowrap">
                Sort by
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-[#E7DFD2] px-3 py-2 text-xs font-medium text-[#161412] focus:outline-none focus:border-[#9A743B]"
              >
                <option value="popular">Popularity &amp; Featured</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Filters Sidebar */}
          <aside
            className={`lg:col-span-3 space-y-7 ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-[#161412]">Refine Selection</h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-[#9A743B] hover:underline"
              >
                Reset all
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-2.5 border-t border-[#E7DFD2] pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6F685F]">
                Category Salon
              </h3>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => navigate('#/collections')}
                  className={`block w-full text-left px-2.5 py-1.5 text-sm transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-[#161412] text-[#FAF7F2] font-medium'
                      : 'text-[#2B2723] hover:text-[#9A743B]'
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => navigate(`#/category/${cat.slug}`)}
                    className={`block w-full text-left px-2.5 py-1.5 text-sm transition-colors ${
                      selectedCategory === cat.slug
                        ? 'bg-[#161412] text-[#FAF7F2] font-medium'
                        : 'text-[#2B2723] hover:text-[#9A743B]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="space-y-3 border-t border-[#E7DFD2] pt-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6F685F]">
                  Maximum Price
                </h3>
                <span className="text-xs font-semibold tabular-nums text-[#161412]">
                  {formatCurrency(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={30000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#9A743B]"
              />
              <div className="flex justify-between text-[11px] text-[#6F685F] tabular-nums">
                <span>$500</span>
                <span>$30,000+</span>
              </div>
            </div>

            {/* Metal Type Filter */}
            <div className="space-y-2.5 border-t border-[#E7DFD2] pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6F685F]">
                Precious Metal
              </h3>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedMetal('all')}
                  className={`block w-full text-left px-2.5 py-1 text-xs ${
                    selectedMetal === 'all'
                      ? 'font-semibold text-[#9A743B]'
                      : 'text-[#2B2723] hover:text-[#9A743B]'
                  }`}
                >
                  All Metals
                </button>
                {METAL_FILTERS.map((metal) => (
                  <button
                    key={metal}
                    type="button"
                    onClick={() => setSelectedMetal(metal)}
                    className={`block w-full text-left px-2.5 py-1 text-xs ${
                      selectedMetal === metal
                        ? 'font-semibold text-[#9A743B]'
                        : 'text-[#2B2723] hover:text-[#9A743B]'
                    }`}
                  >
                    {metal}
                  </button>
                ))}
              </div>
            </div>

            {/* Jewellery Type Filter */}
            <div className="space-y-2.5 border-t border-[#E7DFD2] pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6F685F]">
                Jewellery Type
              </h3>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedType('all')}
                  className={`px-3 py-1.5 text-xs border ${
                    selectedType === 'all'
                      ? 'bg-[#161412] text-white border-[#161412]'
                      : 'bg-white text-[#161412] border-[#E7DFD2]'
                  }`}
                >
                  All
                </button>
                {TYPE_FILTERS.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1.5 text-xs border ${
                      selectedType === type
                        ? 'bg-[#161412] text-white border-[#161412]'
                        : 'bg-white text-[#161412] border-[#E7DFD2] hover:border-[#9A743B]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {/* Active Filters Summary */}
            {(selectedMetal !== 'all' ||
              selectedType !== 'all' ||
              searchQuery.trim() !== '' ||
              maxPrice < 30000) && (
              <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#6F685F]">
                <span>Active filters:</span>
                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex items-center gap-1 bg-white border border-[#E7DFD2] px-2.5 py-1 text-[#161412]"
                  >
                    <span>“{searchQuery}”</span>
                    <X className="h-3 w-3" />
                  </button>
                )}
                {selectedMetal !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedMetal('all')}
                    className="inline-flex items-center gap-1 bg-white border border-[#E7DFD2] px-2.5 py-1 text-[#161412]"
                  >
                    <span>{selectedMetal}</span>
                    <X className="h-3 w-3" />
                  </button>
                )}
                {selectedType !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedType('all')}
                    className="inline-flex items-center gap-1 bg-white border border-[#E7DFD2] px-2.5 py-1 text-[#161412]"
                  >
                    <span>{selectedType}</span>
                    <X className="h-3 w-3" />
                  </button>
                )}
                {maxPrice < 30000 && (
                  <button
                    type="button"
                    onClick={() => setMaxPrice(30000)}
                    className="inline-flex items-center gap-1 bg-white border border-[#E7DFD2] px-2.5 py-1 text-[#161412]"
                  >
                    <span>Up to {formatCurrency(maxPrice)}</span>
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#E7DFD2] p-12 text-center space-y-4">
                <h3 className="font-serif text-2xl text-[#161412]">
                  No creations match your current selection
                </h3>
                <p className="text-sm text-[#6F685F]">
                  Try widening your maximum price or clearing metal and jewellery type filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-[#161412] text-[#FAF7F2] text-xs font-medium hover:bg-[#9A743B] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
