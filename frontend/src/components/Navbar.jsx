import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProducts } from '../context/ProductContext';
import { Menu, X, TreePine, Phone, Mail, Globe, ArrowRight } from 'lucide-react';
import { businessInfo } from '../data/woodData';

export default function Navbar({ activePage, setActivePage }) {
  const { lang, setLang, t } = useLanguage();
  const { openQuoteModal } = useProducts();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'products-section', targetPage: 'home', scrollToId: 'what-we-manufacture', label: t.nav.products },
    { id: 'materials', label: t.nav.materials },
    { id: 'products', label: t.nav.designs },
    { id: 'portfolio', label: t.nav.completedProjects },
    { id: 'quote', label: t.nav.requestQuotation, isQuoteAction: true },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact }
  ];

  const handleNavClick = (link) => {
    setMobileMenuOpen(false);
    if (link.isQuoteAction) {
      openQuoteModal();
      return;
    }
    if (link.scrollToId) {
      setActivePage(link.targetPage || 'home');
      setTimeout(() => {
        const el = document.getElementById(link.scrollToId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    setActivePage(link.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Banner Notice */}
      <div className="bg-wood-900 text-wood-200 text-xs py-2 px-4 border-b border-wood-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Accepting Custom Architectural & Residential Woodwork Orders</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${businessInfo.phone}`} className="hover:text-amberwood transition flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-amberwood" />
              <span>{businessInfo.phone}</span>
            </a>
            <span className="text-wood-600 hidden sm:inline">|</span>
            <div className="flex items-center gap-1.5 text-wood-300">
              <Globe className="w-3.5 h-3.5 text-amberwood" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-wood-800 text-wood-100 text-xs rounded px-1.5 py-0.5 border border-wood-700 focus:outline-none focus:border-amberwood cursor-pointer"
              >
                <option value="en">English (EN)</option>
                <option value="si">සිංහල (SI)</option>
                <option value="ta">தமிழ் (TA)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-wood-200 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div
              onClick={() => handleNavClick({ id: 'home' })}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-11 h-11 rounded-lg bg-wood-800 text-wood-100 flex items-center justify-center text-xl shadow-md group-hover:bg-amberwood transition-colors">
                <TreePine className="w-6 h-6 text-amber-200" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-wood-900 block leading-tight">
                  Heritage Woodcraft
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-wood-600 block">
                  Solid Timber Masterworks
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6 font-medium text-xs xl:text-sm text-wood-800">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link)}
                  className={`transition-colors py-1 relative whitespace-nowrap ${
                    link.isQuoteAction
                      ? 'text-amberwood font-semibold hover:text-wood-900'
                      : activePage === link.id
                        ? 'text-amberwood font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-amberwood'
                        : 'hover:text-amberwood'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Header Right Action */}
            <div className="hidden sm:flex lg:hidden xl:flex items-center gap-3 shrink-0">
              <button
                onClick={() => openQuoteModal()}
                className="bg-wood-800 hover:bg-wood-900 text-wood-50 text-xs font-semibold px-3.5 py-2.5 rounded-lg shadow-sm hover:shadow transition flex items-center gap-2 whitespace-nowrap"
              >
                <span>{t.nav.getQuote}</span>
                <ArrowRight className="w-4 h-4 text-amberwood" />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-wood-800 hover:bg-wood-100 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-wood-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link)}
                className={`w-full text-left py-2.5 px-3 rounded-md text-sm font-medium transition ${
                  link.isQuoteAction
                    ? 'text-amberwood font-semibold hover:bg-wood-50'
                    : activePage === link.id
                      ? 'bg-wood-100 text-amberwood font-semibold'
                      : 'text-wood-800 hover:bg-wood-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 border-t border-wood-100">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openQuoteModal();
                }}
                className="w-full text-center py-3 bg-wood-800 hover:bg-wood-900 text-wood-50 rounded-lg font-semibold text-sm shadow"
              >
                {t.nav.getQuote}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
