import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useLanguage } from '../context/LanguageContext';
import ProductCard from '../components/ProductCard';
import { Search, Filter, SlidersHorizontal, RefreshCw } from 'lucide-react';

export default function Products({ onSelectProductDetail }) {
  const { products, activeCategory, setActiveCategory, activeWood, setActiveWood } = useProducts();
  const { t } = useLanguage();

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const categories = [
    { id: 'all', label: t.categories.all },
    { id: 'doors', label: t.categories.doors },
    { id: 'windows', label: t.categories.windows },
    { id: 'frames', label: t.categories.frames },
    { id: 'beds', label: t.categories.beds },
    { id: 'other', label: t.categories.other }
  ];

  const woodOptions = [
    { id: 'all', label: 'All Timber Species' },
    { id: 'Teak', label: 'Ceylon Teak (තේක්ක)' },
    { id: 'Nadun', label: 'Ceylon Nadun (නැදුන්)' },
    { id: 'Jak', label: 'Ceylon Jak (කොස්)' },
    { id: 'Mahogany', label: 'Swietenia Mahogany (මහෝගනී)' },
    { id: 'Mara', label: 'Rain Tree Mara (මාර)' }
  ];

  // Filtering
  let filtered = products.filter(product => {
    // Category check
    if (activeCategory !== 'all' && product.category !== activeCategory) {
      return false;
    }
    // Wood check
    if (activeWood !== 'all') {
      const matchWood = product.woodTypes.some(w => w.toLowerCase().includes(activeWood.toLowerCase()));
      if (!matchWood) return false;
    }
    // Search check
    if (search.trim()) {
      const s = search.toLowerCase();
      const matchName = product.name.toLowerCase().includes(s);
      const matchDesc = product.shortDescription.toLowerCase().includes(s);
      const matchWood = product.woodTypes.some(w => w.toLowerCase().includes(s));
      if (!matchName && !matchDesc && !matchWood) return false;
    }
    return true;
  });

  // Sorting
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.basePrice - b.basePrice);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.basePrice - a.basePrice);
  } else if (sortBy === 'featured') {
    filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  }

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveWood('all');
    setSearch('');
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
          Our Architectural Catalog
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-wood-950">
          Curated Hardwood Designs
        </h1>
        <p className="text-sm sm:text-base text-wood-600">
          Every piece is fully customizable in width, height, timber species, and protective finish. Select any design to adjust its dimensions or request an itemized quotation.
        </p>
      </div>

      {/* Filter and Search Bar Controls */}
      <div className="bg-white p-5 rounded-2xl border border-wood-200 shadow-sm space-y-4">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-wood-800 text-white shadow-md'
                  : 'bg-wood-100 hover:bg-wood-200 text-wood-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Secondary Filter & Search Row */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-wood-100">
          
          {/* Search Bar */}
          <div className="sm:col-span-5 relative">
            <Search className="w-4 h-4 text-wood-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search doors, windows, beds, dining tables..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-wood-300 rounded-xl text-xs sm:text-sm focus:border-amberwood focus:ring-1 focus:ring-amberwood outline-none"
            />
          </div>

          {/* Wood Filter Dropdown */}
          <div className="sm:col-span-4">
            <select
              value={activeWood}
              onChange={(e) => setActiveWood(e.target.value)}
              className="w-full px-3 py-2 border border-wood-300 rounded-xl text-xs sm:text-sm bg-white font-medium focus:border-amberwood outline-none cursor-pointer"
            >
              {woodOptions.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="sm:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-wood-300 rounded-xl text-xs sm:text-sm bg-white font-medium focus:border-amberwood outline-none cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

        </div>

      </div>

      {/* Results Header Info */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-wood-600 px-1">
        <span>
          Showing <strong>{filtered.length}</strong> handcrafted wood items
        </span>
        {(activeCategory !== 'all' || activeWood !== 'all' || search) && (
          <button
            onClick={handleResetFilters}
            className="text-amberwood hover:text-wood-900 font-semibold flex items-center gap-1 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Product Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectDetail={onSelectProductDetail}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center border border-wood-200 max-w-md mx-auto space-y-4">
          <Filter className="w-10 h-10 text-wood-400 mx-auto" />
          <h3 className="font-serif text-xl font-bold text-wood-900">No Matching Designs Found</h3>
          <p className="text-xs text-wood-600">
            We couldn't find items matching your filter criteria. You can clear filters or request a fully custom bespoke build.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2.5 rounded-xl bg-wood-800 text-white text-xs font-semibold hover:bg-wood-900 transition"
          >
            Clear All Filters
          </button>
        </div>
      )}

    </div>
  );
}
