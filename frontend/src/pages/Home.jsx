import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import {
  TreePine,
  Ruler,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Hammer,
  Truck,
  FileCheck,
  Layers,
  Star,
  Quote
} from 'lucide-react';

export default function Home({ setActivePage, onSelectProductDetail }) {
  const { t } = useLanguage();
  const { products, openQuoteModal, setActiveCategory } = useProducts();

  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 6);

  const categories = [
    {
      id: 'doors',
      name: 'Solid Wood Doors',
      sinhalaName: 'දොරවල්',
      desc: 'Architectural pivot doors, hand-carved temple doors, and french entryways.',
      count: products.filter(p => p.category === 'doors').length,
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'windows',
      name: 'Custom Windows',
      sinhalaName: 'ජනෙල්',
      desc: 'Colonial louvered shutters, arched frames, and weather-proof casements.',
      count: products.filter(p => p.category === 'windows').length,
      image: 'https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'frames',
      name: 'Door Frames (උළුවහු)',
      sinhalaName: 'උළුවහු සහ ආරුක්කු',
      desc: 'Heavy single & double rebate solid wood frames with precision rebates.',
      count: products.filter(p => p.category === 'frames').length,
      image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'beds',
      name: 'Handcrafted Beds',
      sinhalaName: 'ඇඳන්',
      desc: 'Minimalist platform beds, 4-poster canopy frames, and hydraulic storage beds.',
      count: products.filter(p => p.category === 'beds').length,
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'other',
      name: 'Bespoke Furniture',
      sinhalaName: 'වෙනත් ගෘහභාණ්ඩ',
      desc: 'Live edge dining tables, teak wardrobes, executive desks, and consoles.',
      count: products.filter(p => p.category === 'other').length,
      image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    setActivePage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-gradient-to-b from-wood-100 via-wood-50 to-wood-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-wood-200/80 border border-wood-300 text-wood-800 text-xs font-semibold tracking-wide uppercase">
                <Hammer className="w-3.5 h-3.5 text-amberwood" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-wood-950 leading-[1.14]">
                {t.hero.title}
              </h1>

              <p className="text-base sm:text-lg text-wood-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                {t.hero.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => openQuoteModal()}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-wood-800 hover:bg-wood-900 text-wood-50 font-semibold text-base shadow-lg shadow-wood-900/15 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <TreePine className="w-5 h-5 text-amberwood" />
                  <span>{t.hero.ctaQuote}</span>
                </button>
                <button
                  onClick={() => {
                    setActivePage('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white hover:bg-wood-100 text-wood-900 border border-wood-300 font-semibold text-base shadow-sm hover:shadow transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amberwood" />
                  <span>Explore Designs</span>
                </button>
              </div>

              {/* Key Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-wood-200 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-wood-200 flex items-center justify-center text-wood-800 shrink-0 mt-0.5">
                    <Ruler className="w-4 h-4 text-amberwood" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-wood-900">{t.hero.guarantee1}</h4>
                    <p className="text-xs text-wood-600">Tailored to exact opening</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-wood-200 flex items-center justify-center text-wood-800 shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-wood-900">{t.hero.guarantee2}</h4>
                    <p className="text-xs text-wood-600">Teak, Nadun, Jak & Mahogany</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-wood-200 flex items-center justify-center text-wood-800 shrink-0 mt-0.5">
                    <Layers className="w-4 h-4 text-amberwood" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-wood-900">{t.hero.guarantee3}</h4>
                    <p className="text-xs text-wood-600">Kiln seasoned & sealed</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-wood-200 aspect-[4/5]">
                  <img
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80"
                    alt="Custom Solid Wood Door and Entryway"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-wood-950/80 via-transparent to-transparent"></div>

                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-wood-200 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-amberwood">Masterwork Build</span>
                        <h3 className="font-serif text-lg font-bold text-wood-900">Ceylon Teak Architectural Pivot Door</h3>
                        <p className="text-xs text-wood-600">Custom carved pull handle • Natural matte seal</p>
                      </div>
                      <button
                        onClick={() => openQuoteModal(products[0])}
                        className="px-3 py-1.5 text-xs bg-wood-800 hover:bg-wood-900 text-white rounded-md font-medium"
                      >
                        Customize
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= WHAT WE MANUFACTURE FOR YOU ================= */}
      <section id="what-we-manufacture" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
            Browse By Category
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-wood-900 mt-2">
            What We Manufacture For You
          </h2>
          <p className="text-sm text-wood-600 mt-2">
            Select any category to explore our curated hardwood designs and customize sizes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-wood-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-wood-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 right-2.5 bg-wood-900/80 text-white text-[11px] font-bold px-2 py-0.5 rounded-full backdrop-blur-sm">
                  {cat.count} Designs
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-wood-900 group-hover:text-amberwood transition">
                    {cat.name}
                  </h3>
                  <span className="text-xs text-amberwood font-medium block mb-1">
                    {cat.sinhalaName}
                  </span>
                  <p className="text-xs text-wood-600 line-clamp-2">
                    {cat.desc}
                  </p>
                </div>
                <div className="mt-4 pt-2 flex items-center text-xs font-semibold text-wood-800 group-hover:text-amberwood">
                  <span>Explore Designs</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= HOW IT WORKS (5 STEPS) ================= */}
      <section className="bg-wood-100 py-16 border-y border-wood-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
              Simple & Transparent
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-wood-900 mt-2">
              {t.howItWorks.title}
            </h2>
            <p className="text-sm text-wood-600 mt-2">
              {t.howItWorks.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { num: '01', title: t.howItWorks.step1Title, desc: t.howItWorks.step1Desc, icon: TreePine },
              { num: '02', title: t.howItWorks.step2Title, desc: t.howItWorks.step2Desc, icon: Ruler },
              { num: '03', title: t.howItWorks.step3Title, desc: t.howItWorks.step3Desc, icon: FileCheck },
              { num: '04', title: t.howItWorks.step4Title, desc: t.howItWorks.step4Desc, icon: Hammer },
              { num: '05', title: t.howItWorks.step5Title, desc: t.howItWorks.step5Desc, icon: Truck }
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-wood-200/80 shadow-sm relative flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-wood-800 text-amberwood flex items-center justify-center">
                        <Icon className="w-5 h-5 text-amberwood" />
                      </div>
                      <span className="text-2xl font-serif font-bold text-wood-300">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="font-serif text-base font-bold text-wood-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-wood-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURED DESIGNS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
              Curated Masterpieces
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-wood-900 mt-2">
              Featured Custom Designs
            </h2>
            <p className="text-sm text-wood-600 mt-1">
              Select any piece to request custom sizing or adjust the hardwood material.
            </p>
          </div>
          <button
            onClick={() => {
              setActivePage('products');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="self-start sm:self-auto text-xs font-bold text-wood-800 hover:text-amberwood flex items-center gap-1.5 transition"
          >
            <span>View All 35+ Designs</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectDetail={onSelectProductDetail}
            />
          ))}
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-wood-900 text-wood-100 rounded-3xl p-8 sm:p-14 border border-wood-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-amberwood">
                Generational Craftsmanship
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                Why Discerning Architects & Homeowners Choose Heritage Woodcraft
              </h2>
              <p className="text-sm text-wood-300 leading-relaxed">
                Unlike mass-market factories that hide compressed fiberboard behind cheap stickers, we believe in the heirloom permanence of solid timber. Each door, window, frame, and bed is a singular work of art.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-wood-800 text-amberwood flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Vacuum Kiln Seasoned Hardwoods</h4>
                    <p className="text-xs text-wood-400">Timbers dried to 9-11% equilibrium moisture to prevent swelling, jamming, or cracking in rainy seasons.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-wood-800 text-amberwood flex items-center justify-center shrink-0 mt-0.5">
                    <Ruler className="w-4 h-4 text-amberwood" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Millimeter Precision Custom Sizing</h4>
                    <p className="text-xs text-wood-400">Non-standard wall openings or arched masonry headers are tailored without cutting shortcuts.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-wood-800 text-amberwood flex items-center justify-center shrink-0 mt-0.5">
                    <Layers className="w-4 h-4 text-amberwood" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Certified Ethical Sri Lankan Timbers</h4>
                    <p className="text-xs text-wood-400">Authentic certified Ceylon Teak, Nadun, Kos, and Swietenia Mahogany harvested with State Timber permits.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=600&q=80"
                  alt="Artisan wood joinery"
                  className="rounded-2xl object-cover h-52 w-full shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=600&q=80"
                  alt="Custom wood finishing"
                  className="rounded-2xl object-cover h-52 w-full shadow-lg mt-6"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
            Client Experiences
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-wood-900 mt-2">
            Trusted by Architects & Homeowners Across the Island
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Arch. Ruwan Wickramasinghe",
              role: "Principal Architect, Colombo",
              quote: "Heritage Woodcraft executed 40 custom pivot doors and louvered sashes for our seaside boutique hotel project in Galle. The kiln seasoning is impeccable—two monsoon cycles later, not a single door has warped.",
              rating: 5
            },
            {
              name: "Nirosha Jayawardena",
              role: "Villa Owner, Kandy",
              quote: "We brought a hand-drawn sketch of a traditional Nadun 4-poster bed and carved temple entry door. The master craftsmen matched the exact antique finish of our 100-year-old estate. Outstanding artistry.",
              rating: 5
            },
            {
              name: "David & Chamari Harrison",
              role: "Homeowners, Battaramulla",
              quote: "Ordering custom sized door frames (උළුවහු) and a live edge Mara dining table was seamless. Their live quote builder was transparent, delivery was right on schedule, and the timber scent is heavenly.",
              rating: 5
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-7 rounded-2xl border border-wood-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-wood-300 mb-2" />
                <p className="text-xs sm:text-sm text-wood-700 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-wood-100">
                <span className="font-serif font-bold text-sm text-wood-900 block">{item.name}</span>
                <span className="text-[11px] text-wood-500">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CALL TO ACTION BANNER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-wood-800 to-wood-900 rounded-3xl p-8 sm:p-14 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest text-amberwood">
              Start Your Project Today
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Ready to Craft Solid Wood Masterpieces for Your Home?
            </h2>
            <p className="text-sm text-wood-300 leading-relaxed">
              Get an instant quotation on our curated hardwood designs tailored to your exact dimensions and timber preference.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={() => openQuoteModal()}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-amberwood hover:bg-amber-600 text-white font-semibold text-sm shadow transition"
              >
                Get a Free Quote
              </button>
              <button
                onClick={() => {
                  setActivePage('products');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-wood-950/60 hover:bg-wood-950 text-white border border-wood-600 font-semibold text-sm transition"
              >
                Explore Designs
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
