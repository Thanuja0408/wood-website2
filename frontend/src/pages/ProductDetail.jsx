import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useAdmin } from '../context/AdminContext';
import { businessInfo } from '../data/woodData';
import {
  ArrowLeft,
  Ruler,
  TreePine,
  ShieldCheck,
  Check,
  MessageSquare,
  Sparkles,
  Send,
  HelpCircle
} from 'lucide-react';

const woodMultipliers = {
  'Teak (තේක්ක)': 1.5,
  'Nadun (නැදුන්)': 1.65,
  'Jak (කොස්)': 1.35,
  'Mahogany (මහෝගනී)': 1.25,
  'Mara (මාර)': 1.15
};

export default function ProductDetail({ product, onBack, onOpenQuote }) {
  if (!product) return null;

  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [unit, setUnit] = useState(product.defaultDimensions?.unit || 'inches');
  const [width, setWidth] = useState(product.defaultDimensions?.width || 36);
  const [height, setHeight] = useState(product.defaultDimensions?.height || 84);
  const [thickness, setThickness] = useState(product.defaultDimensions?.thickness || 1.75);
  const [selectedWood, setSelectedWood] = useState(product.woodTypes[0] || 'Teak (තේක්ක)');
  const [selectedFinish, setSelectedFinish] = useState(product.availableFinishes?.[0] || 'Natural Matte Oil');
  const [notes, setNotes] = useState('');

  // Live price estimate calculation
  const multiplier = woodMultipliers[selectedWood] || 1.3;
  const standardArea = 36 * 84;
  const currentArea = width * height;
  const areaRatio = currentArea / standardArea;
  const estimatedTotal = Math.round(product.basePrice * (0.6 + 0.4 * areaRatio) * (multiplier / 1.3));

  const handleWhatsAppChat = () => {
    const text = `Hello ${businessInfo.name}! I would like to order/customize the "${product.name}":
- Dimensions: ${width}W × ${height}H × ${thickness}T (${unit})
- Selected Wood: ${selectedWood}
- Finish: ${selectedFinish}
- Estimated Price: ~$${estimatedTotal}
- Notes: ${notes || 'None'}
Could you please verify the fabrication timeline?`;

    window.open(`https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Back button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-bold text-wood-700 hover:text-amberwood transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Design Gallery</span>
      </button>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-wood-100 border border-wood-200 aspect-[4/3] shadow-md">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
            {product.isFeatured && (
              <span className="absolute top-4 left-4 bg-amberwood text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                Featured Masterwork
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                    activeImage === img ? 'border-amberwood shadow-md scale-105' : 'border-wood-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Timber Quality Highlights */}
          <div className="bg-wood-100/70 rounded-2xl p-6 border border-wood-200/80 space-y-3">
            <h4 className="font-serif text-base font-bold text-wood-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Craftsmanship & Timber Standards</span>
            </h4>
            <ul className="text-xs text-wood-700 space-y-2">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-amberwood shrink-0 mt-0.5" />
                <span><strong>Kiln Seasoned:</strong> Wood moisture controlled below 11% to eliminate seasonal warping.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-amberwood shrink-0 mt-0.5" />
                <span><strong>Authentic Joinery:</strong> Traditional mortise and tenon or dovetail joints with zero mechanical wobble.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-amberwood shrink-0 mt-0.5" />
                <span><strong>Chemical Protection:</strong> Vacuum pressure treated against termites, wood borers, and tropical fungi.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Details & Customizer */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amberwood block">
              {product.categoryName}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-wood-950 mt-1">
              {product.name}
            </h1>
            <p className="text-sm text-wood-600 mt-3 leading-relaxed">
              {product.fullDescription}
            </p>
          </div>

          {/* Customizer Box */}
          <div className="bg-white rounded-2xl border border-wood-200 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-wood-100">
              <span className="font-serif text-lg font-bold text-wood-900 flex items-center gap-2">
                <Ruler className="w-5 h-5 text-amberwood" />
                <span>Customize Your Measurements</span>
              </span>
              <div className="flex rounded-md bg-wood-100 p-0.5 text-xs font-semibold">
                {['inches', 'cm', 'feet'].map(u => (
                  <button
                    key={u}
                    onClick={() => setUnit(u)}
                    className={`px-2.5 py-1 rounded transition uppercase ${unit === u ? 'bg-white text-wood-900 shadow-sm' : 'text-wood-600'}`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            {/* Dimension Inputs */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-wood-600 block mb-1">Width ({unit})</label>
                <input
                  type="number"
                  step="0.1"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-wood-300 rounded-lg text-sm font-bold focus:border-amberwood outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-wood-600 block mb-1">Height ({unit})</label>
                <input
                  type="number"
                  step="0.1"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-wood-300 rounded-lg text-sm font-bold focus:border-amberwood outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-wood-600 block mb-1">Thickness ({unit})</label>
                <input
                  type="number"
                  step="0.05"
                  value={thickness}
                  onChange={(e) => setThickness(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-wood-300 rounded-lg text-sm font-bold focus:border-amberwood outline-none"
                />
              </div>
            </div>

            {/* Wood Selection */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                Available Hardwood Species
              </label>
              <div className="grid grid-cols-2 gap-2">
                {product.woodTypes.map((wood) => (
                  <button
                    key={wood}
                    type="button"
                    onClick={() => setSelectedWood(wood)}
                    className={`p-3 rounded-xl border text-left text-xs font-medium transition ${
                      selectedWood === wood
                        ? 'border-wood-800 bg-wood-100 text-wood-900 font-bold ring-1 ring-wood-800'
                        : 'border-wood-200 bg-white text-wood-700 hover:border-wood-300'
                    }`}
                  >
                    <span>{wood}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Finish Selection */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                Finish & Polish
              </label>
              <select
                value={selectedFinish}
                onChange={(e) => setSelectedFinish(e.target.value)}
                className="w-full px-3 py-2.5 border border-wood-300 rounded-xl text-xs sm:text-sm bg-white font-medium focus:border-amberwood outline-none cursor-pointer"
              >
                {product.availableFinishes?.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            {/* Custom Notes */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1">
                Special Requests or Notes
              </label>
              <input
                type="text"
                placeholder="E.g. pivot hardware included, stained glass inserts..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 border border-wood-300 rounded-lg text-xs sm:text-sm focus:border-amberwood outline-none"
              />
            </div>

            {/* Live Pricing Estimation Bar */}
            <div className="bg-wood-100 p-4 rounded-xl flex items-center justify-between border border-wood-200">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-wood-500 block">
                  Estimated Price
                </span>
                <span className="text-2xl font-serif font-bold text-wood-950">
                  ${estimatedTotal}
                </span>
              </div>
              <span className="text-xs text-wood-600 bg-white px-2.5 py-1 rounded-md border border-wood-200">
                100% Solid Wood
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => onOpenQuote(product)}
                className="flex-1 py-3.5 px-5 rounded-xl bg-wood-800 hover:bg-wood-900 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md transition"
              >
                <Send className="w-4 h-4 text-amberwood" />
                <span>Request Official Quotation</span>
              </button>
              <button
                onClick={handleWhatsAppChat}
                className="py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition"
              >
                <i className="fa-brands fa-whatsapp text-base"></i>
                <span>Chat on WhatsApp</span>
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
