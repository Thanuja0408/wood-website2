import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProducts } from '../context/ProductContext';
import { Shield, Sparkles, Check, Star, Ruler, Info } from 'lucide-react';

export default function Materials({ onOpenQuote }) {
  const { t } = useLanguage();
  const { materials } = useProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fadeIn">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
          Timber Science & Selection
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-wood-950">
          {t.materials.title}
        </h1>
        <p className="text-sm sm:text-base text-wood-600">
          {t.materials.subtitle} We never use synthetic veneers or composite boards. Every door, window, frame, and bed is built from 100% solid seasoned hardwood.
        </p>
      </div>

      {/* Materials Cards List */}
      <div className="space-y-8">
        {materials.map((mat, idx) => (
          <div
            key={mat.id}
            className="bg-white rounded-3xl overflow-hidden border border-wood-200 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Image Col */}
            <div className="lg:col-span-5 relative bg-wood-100 min-h-[280px]">
              <img
                src={mat.image}
                alt={mat.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-wood-900/85 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>Rating: {mat.rating}/5</span>
              </div>
            </div>

            {/* Info Col */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-wood-100 pb-3">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-wood-950">
                      {mat.name}
                    </h2>
                    <span className="text-xs italic text-wood-500 font-mono">
                      {mat.scientificName}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-amberwood bg-wood-100 px-3 py-1 rounded-md self-start sm:self-auto">
                    {mat.durability}
                  </span>
                </div>

                <p className="text-sm text-wood-700 leading-relaxed mt-3">
                  {mat.description}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 text-xs">
                  <div className="bg-wood-50 p-3 rounded-xl border border-wood-200">
                    <span className="font-bold text-wood-900 block mb-1">
                      {t.materials.hardness}:
                    </span>
                    <span className="text-wood-600">{mat.hardness}</span>
                  </div>

                  <div className="bg-wood-50 p-3 rounded-xl border border-wood-200">
                    <span className="font-bold text-wood-900 block mb-1">
                      Natural Color & Patina:
                    </span>
                    <span className="text-wood-600">{mat.color}</span>
                  </div>

                  <div className="bg-wood-50 p-3 rounded-xl border border-wood-200 sm:col-span-2">
                    <span className="font-bold text-wood-900 block mb-1">
                      {t.materials.termite}:
                    </span>
                    <span className="text-wood-600">{mat.termiteResistance}</span>
                  </div>
                </div>

                {/* Recommended Uses */}
                <div className="mt-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-2">
                    {t.materials.bestUses}:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {mat.bestUses.map((use, uIdx) => (
                      <span
                        key={uIdx}
                        className="bg-wood-100 text-wood-800 text-xs px-2.5 py-1 rounded-md font-medium border border-wood-200 flex items-center gap-1"
                      >
                        <Check className="w-3 h-3 text-amberwood" />
                        <span>{use}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-wood-100 flex items-center justify-between">
                <span className="text-xs text-wood-500">
                  Ethically sourced with State Timber Permit
                </span>
                <button
                  onClick={() => onOpenQuote()}
                  className="px-4 py-2 bg-wood-800 hover:bg-wood-900 text-white rounded-xl text-xs font-semibold transition"
                >
                  Quote in this Wood
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
