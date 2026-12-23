import React from 'react';
import { useProducts } from '../context/ProductContext';
import { Ruler, Sparkles, MessageSquare, ArrowRight, Eye } from 'lucide-react';

export default function ProductCard({ product, onSelectDetail }) {
  const { openQuoteModal } = useProducts();

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group bg-white rounded-3xl overflow-hidden border border-wood-200/90 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between tilt-card"
    >
      {/* Product Image Container */}
      <div className="relative aspect-[4/3] bg-wood-100 overflow-hidden cursor-pointer" onClick={() => onSelectDetail(product)}>
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wood-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Featured Badge */}
        {product.isFeatured && (
          <span className="absolute top-3 left-3 bg-amberwood text-white text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
            Featured
          </span>
        )}

        {/* Category tag */}
        <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md text-wood-900 text-xs font-semibold px-2.5 py-1 rounded-lg shadow-sm">
          {product.categoryName}
        </span>

        {/* Quick view button overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="bg-wood-900/85 text-white text-xs px-4 py-2 rounded-full font-semibold backdrop-blur-md shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-3.5 h-3.5 text-amberwood" />
            <span>Inspect 3D Specs</span>
          </span>
        </div>
      </div>

      {/* Card Body with 3D Inner Pop */}
      <div className="p-5 flex-1 flex flex-col justify-between tilt-inner">
        <div>
          <h3
            onClick={() => onSelectDetail(product)}
            className="font-serif text-lg font-bold text-wood-900 hover:text-amberwood transition cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-wood-600 line-clamp-2 mt-1.5 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Hardwood species tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.woodTypes.slice(0, 3).map((w, idx) => (
              <span
                key={idx}
                className="bg-wood-100 text-wood-800 text-[10px] font-medium px-2 py-0.5 rounded border border-wood-200"
              >
                {w}
              </span>
            ))}
          </div>
        </div>

        {/* Dimensions & Action Row */}
        <div className="mt-5 pt-3 border-t border-wood-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] uppercase font-bold text-wood-400 tracking-wider block">
              Starting From
            </span>
            <span className="text-base font-bold text-wood-900">
              ${product.basePrice}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelectDetail(product)}
              className="p-2 rounded-xl border border-wood-300 text-wood-700 hover:bg-wood-100 transition"
              title="Full Specifications"
            >
              <Ruler className="w-4 h-4" />
            </button>
            <button
              onClick={() => openQuoteModal(product)}
              className="px-3.5 py-2 rounded-xl bg-wood-800 hover:bg-wood-900 text-white text-xs font-semibold shadow-sm hover:scale-105 active:scale-95 transition flex items-center gap-1.5"
            >
              <span>Get Quote</span>
              <ArrowRight className="w-3.5 h-3.5 text-amberwood" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
