import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TreePine, Phone, Mail, MapPin, Clock, ArrowRight, Heart } from 'lucide-react';
import { businessInfo } from '../data/woodData';

export default function Footer({ setActivePage }) {
  const { t } = useLanguage();

  const handleNav = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-wood-950 text-wood-300 pt-16 pb-12 border-t-4 border-amberwood">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-wood-800">
          
          {/* Col 1 & 2: Brand Story */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-wood-800 text-amberwood flex items-center justify-center text-xl shadow">
                <TreePine className="w-6 h-6 text-amberwood" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white block">
                Heritage Woodcraft
              </span>
            </div>
            <p className="text-sm text-wood-400 leading-relaxed max-w-sm">
              Sri Lanka's premier custom solid wood workshop. Specializing in precision-crafted doors, windows, door frames, platform beds, and bespoke architectural woodwork engineered from 100% seasoned hardwoods.
            </p>
            <div className="pt-2 flex items-center gap-4 text-wood-400">
              <a href="#" className="w-9 h-9 rounded-full bg-wood-900 hover:bg-amberwood hover:text-white flex items-center justify-center transition">
                <i className="fa-brands fa-facebook-f text-sm"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-wood-900 hover:bg-amberwood hover:text-white flex items-center justify-center transition">
                <i className="fa-brands fa-instagram text-sm"></i>
              </a>
              <a href={`https://wa.me/${businessInfo.whatsapp}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-wood-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition">
                <i className="fa-brands fa-whatsapp text-sm"></i>
              </a>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="text-white font-serif text-lg font-semibold mb-4 tracking-wide border-b border-wood-800 pb-2">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-amberwood transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-wood-600" /> {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('home');
                    setTimeout(() => {
                      const el = document.getElementById('what-we-manufacture');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 60);
                  }}
                  className="hover:text-amberwood transition flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-wood-600" /> {t.nav.products}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('materials')} className="hover:text-amberwood transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-wood-600" /> {t.nav.materials}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-amberwood transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-wood-600" /> {t.nav.designs}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('portfolio')} className="hover:text-amberwood transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-wood-600" /> {t.nav.completedProjects}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-amberwood transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-wood-600" /> {t.nav.about}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-amberwood transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-wood-600" /> {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Categories */}
          <div>
            <h4 className="text-white font-serif text-lg font-semibold mb-4 tracking-wide border-b border-wood-800 pb-2">
              Hardwood Items
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-amberwood transition">
                  Solid Pivot & Entrance Doors
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-amberwood transition">
                  Colonial Louvered Windows
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-amberwood transition">
                  Engineered Door Frames (උළුවහු)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-amberwood transition">
                  Floating Platform & 4-Poster Beds
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('products')} className="hover:text-amberwood transition">
                  Live Edge Dining Slabs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact Details */}
          <div>
            <h4 className="text-white font-serif text-lg font-semibold mb-4 tracking-wide border-b border-wood-800 pb-2">
              Contact & Workshop
            </h4>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amberwood shrink-0 mt-0.5" />
                <span>{businessInfo.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amberwood shrink-0" />
                <a href={`tel:${businessInfo.phone}`} className="hover:text-amberwood transition">
                  {businessInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amberwood shrink-0" />
                <a href={`mailto:${businessInfo.email}`} className="hover:text-amberwood transition">
                  {businessInfo.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-1 text-wood-400">
                <Clock className="w-4 h-4 text-wood-500 shrink-0 mt-0.5" />
                <span>Mon – Sat: 8:00 AM – 6:00 PM<br/>Sunday: By Appointment</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-wood-500">
          <div>
            &copy; {new Date().getFullYear()} {businessInfo.name}. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1 text-wood-400">
              Crafted with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for timeless spaces
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
