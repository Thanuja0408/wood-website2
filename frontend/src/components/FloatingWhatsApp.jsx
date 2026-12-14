import React from 'react';
import { businessInfo } from '../data/woodData';

export default function FloatingWhatsApp() {
  const defaultText = encodeURIComponent(
    `Hello ${businessInfo.name}! I am interested in inquiring about a custom woodwork quote for doors/windows/furniture.`
  );
  const waUrl = `https://wa.me/${businessInfo.whatsapp}?text=${defaultText}`;

  return (
    <aside aria-label="WhatsApp Quick Contact" className="fixed bottom-6 right-6 z-50 flex items-center group">
      {/* Tooltip on hover */}
      <span className="mr-3 px-3.5 py-1.5 rounded-lg bg-wood-950 text-white text-xs font-semibold shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden sm:block">
        Chat with our Master Carpenter on WhatsApp
      </span>

      {/* Floating Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center text-2xl shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 ring-4 ring-emerald-400/30"
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>
    </aside>
  );
}
