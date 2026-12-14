import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TreePine, Hammer, ShieldCheck, Heart, Award, Users } from 'lucide-react';

export default function About({ onOpenQuote }) {
  const { t } = useLanguage();
  const [counts, setCounts] = useState({ years: 0, builds: 0, solid: 0 });

  useEffect(() => {
    // Smooth counter animation on mount
    const duration = 1500;
    const start = performance.now();

    function step(timestamp) {
      const progress = Math.min((timestamp - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // cubic ease out
      setCounts({
        years: Math.floor(ease * 45),
        builds: Math.floor(ease * 2800),
        solid: Math.floor(ease * 100)
      });
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
          Our Heritage & Ethos
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-wood-950">
          {t.about.title}
        </h1>
        <p className="text-sm sm:text-base text-wood-600">
          {t.about.subtitle} Based in Moratuwa, the historic capital of Sri Lankan carpentry, we bridge sacred woodcarving traditions with contemporary architectural precision.
        </p>
      </div>

      {/* Story & Workshop Visual with 3D Tilt */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5 text-wood-700 leading-relaxed text-sm sm:text-base">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-wood-950">
            Founded on Genuine Timber, Honed by Generational Artisans
          </h2>
          <p>
            Heritage Woodcraft was founded with a singular conviction: that real wood possesses a soul, warmth, and resilience that manufactured particle board can never imitate.
          </p>
          <p>
            Our master carpenters were apprenticed in traditional hand-joinery—learning to read the grain direction, detect hidden sap pockets, and carve intricate temple rosettes by hand using Japanese waterstones and traditional gouges.
          </p>
          <p>
            Today, our modern 15,000 sq.ft facility combines advanced computer-controlled kiln drying and European multi-axis thicknessers with the same tactile hand-finishing that has preserved 200-year-old Sri Lankan manor doors to this day.
          </p>

          <div className="pt-2 grid grid-cols-3 gap-4 border-t border-wood-200">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-wood-200 tilt-card">
              <span className="font-serif text-3xl font-bold text-wood-900 block">{counts.years}+</span>
              <span className="text-xs text-wood-500 font-semibold">Years Experience</span>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-wood-200 tilt-card">
              <span className="font-serif text-3xl font-bold text-wood-900 block">{counts.builds.toLocaleString()}+</span>
              <span className="text-xs text-wood-500 font-semibold">Doors & Beds Built</span>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-wood-200 tilt-card">
              <span className="font-serif text-3xl font-bold text-wood-900 block">{counts.solid}%</span>
              <span className="text-xs text-wood-500 font-semibold">Solid Hardwood</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=600&q=80"
            alt="Timber planning workshop"
            className="rounded-3xl object-cover h-64 w-full shadow-lg tilt-card hover:scale-105 transition-transform duration-500"
          />
          <img
            src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=600&q=80"
            alt="Hand chiseling wood"
            className="rounded-3xl object-cover h-64 w-full shadow-lg mt-8 tilt-card hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Craftsmanship Pillars */}
      <div className="bg-wood-100 rounded-3xl p-8 sm:p-12 border border-wood-200">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
            Guaranteed Standards
          </span>
          <h2 className="font-serif text-3xl font-bold text-wood-950 mt-1">
            {t.about.valuesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-3xl border border-wood-200 shadow-sm space-y-3 tilt-card">
            <div className="w-11 h-11 rounded-xl bg-wood-800 text-amberwood flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="font-serif text-lg font-bold text-wood-900">
              {t.about.v1Title}
            </h3>
            <p className="text-xs sm:text-sm text-wood-600 leading-relaxed">
              {t.about.v1Desc}
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-wood-200 shadow-sm space-y-3 tilt-card">
            <div className="w-11 h-11 rounded-xl bg-wood-800 text-amberwood flex items-center justify-center">
              <Award className="w-6 h-6 text-amberwood" />
            </div>
            <h3 className="font-serif text-lg font-bold text-wood-900">
              {t.about.v2Title}
            </h3>
            <p className="text-xs sm:text-sm text-wood-600 leading-relaxed">
              {t.about.v2Desc}
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-wood-200 shadow-sm space-y-3 tilt-card">
            <div className="w-11 h-11 rounded-xl bg-wood-800 text-amberwood flex items-center justify-center">
              <Hammer className="w-6 h-6 text-amberwood" />
            </div>
            <h3 className="font-serif text-lg font-bold text-wood-900">
              {t.about.v3Title}
            </h3>
            <p className="text-xs sm:text-sm text-wood-600 leading-relaxed">
              {t.about.v3Desc}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
