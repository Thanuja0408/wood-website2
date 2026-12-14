import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProducts } from '../context/ProductContext';
import { Layers, Calendar, MapPin, TreePine, ArrowRight, MoveHorizontal } from 'lucide-react';

function ComparisonSlider({ beforeImg, afterImg, title, client, year, woodUsed, summary, onOpenQuote }) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let pos = ((clientX - rect.left) / rect.width) * 100;
    if (pos < 5) pos = 5;
    if (pos > 95) pos = 95;
    setSliderPos(pos);
  };

  const handleMouseMove = (e) => {
    if (e.buttons === 1) { // dragging
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-wood-200 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between tilt-card">
      {/* Interactive 3D Draggable Comparison Viewport */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative aspect-[16/10] bg-wood-950 overflow-hidden cursor-ew-resize select-none"
      >
        {/* Background Image: Finished Installed */}
        <img
          src={afterImg}
          alt="Finished Work"
          loading="lazy"
          className="w-full h-full object-cover"
        />

        {/* Foreground Clip: Workshop Raw Joinery */}
        <div
          className="absolute top-0 left-0 h-full overflow-hidden z-10"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={beforeImg}
            alt="Workshop Joinery"
            loading="lazy"
            className="absolute top-0 left-0 max-w-none h-full object-cover"
            style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
          />
        </div>

        {/* 3D Draggable Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 z-20 w-1 bg-amberwood shadow-[0_0_12px_rgba(200,125,50,0.9)] cursor-ew-resize -translate-x-1/2"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-wood-950 border-2 border-amberwood text-amber-200 flex items-center justify-center text-xs shadow-xl">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Floating Labels */}
        <span className="absolute top-3 left-3 z-30 bg-wood-900/85 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-md shadow">
          Workshop Raw
        </span>
        <span className="absolute top-3 right-3 z-30 bg-wood-900/85 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow">
          Finished Estate
        </span>
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 bg-black/60 backdrop-blur-md text-wood-300 text-[10px] px-3 py-0.5 rounded-full pointer-events-none">
          Drag slider to inspect joinery
        </span>
      </div>

      {/* Body Details */}
      <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amberwood mb-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{client}</span>
          </div>

          <h3 className="font-serif text-2xl font-bold text-wood-950">
            {title}
          </h3>

          <p className="text-xs sm:text-sm text-wood-600 mt-2 leading-relaxed">
            {summary}
          </p>

          <div className="mt-4 pt-3 border-t border-wood-100 flex items-center gap-2 text-xs font-semibold text-wood-700">
            <TreePine className="w-4 h-4 text-amberwood" />
            <span>Hardwood: {woodUsed}</span>
          </div>
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-wood-100">
          <span className="text-xs text-wood-500">
            {year} Installation
          </span>
          <button
            onClick={() => onOpenQuote()}
            className="text-xs font-bold text-wood-800 hover:text-amberwood flex items-center gap-1 hover:translate-x-1 transition-all"
          >
            <span>Request Similar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio({ onOpenQuote }) {
  const { t } = useLanguage();
  const { projects } = useProducts();
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fadeIn">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
          Our Proven Track Record
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-wood-950">
          {t.portfolio.title}
        </h1>
        <p className="text-sm sm:text-base text-wood-600">
          Drag the interactive central slider on any project to compare raw workshop joinery with the final on-site installation.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 overflow-x-auto pb-2">
        {['all', 'doors', 'windows', 'beds', 'other'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold capitalize transition ${
              filter === cat
                ? 'bg-wood-800 text-white shadow'
                : 'bg-white text-wood-700 border border-wood-200 hover:bg-wood-100'
            }`}
          >
            {cat === 'all' ? 'All Installations' : cat}
          </button>
        ))}
      </div>

      {/* Interactive 3D Comparison Sliders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((proj) => (
          <ComparisonSlider
            key={proj.id}
            beforeImg={proj.beforeImg}
            afterImg={proj.afterImg}
            title={proj.title}
            client={proj.client}
            year={proj.year}
            woodUsed={proj.woodUsed}
            summary={proj.summary}
            onOpenQuote={onOpenQuote}
          />
        ))}
      </div>

    </div>
  );
}
