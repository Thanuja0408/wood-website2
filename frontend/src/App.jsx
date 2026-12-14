import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ProductProvider, useProducts } from './context/ProductContext';
import { AdminProvider } from './context/AdminContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import QuoteModal from './components/QuoteModal';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Materials from './pages/Materials';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';

function MainContent() {
  const [activePage, setActivePage] = useState(() => {
    if (window.location.hash === '#admin' || new URLSearchParams(window.location.search).has('admin')) {
      return 'admin';
    }
    return 'home';
  });
  const [currentProduct, setCurrentProduct] = useState(null);
  const { openQuoteModal, toastMessage } = useProducts();

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') setActivePage('admin');
    };
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setActivePage(prev => (prev === 'admin' ? 'home' : 'admin'));
      }
    };
    window.addEventListener('hashchange', onHashChange);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleSelectProductDetail = (product) => {
    setCurrentProduct(product);
    setActivePage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToGallery = () => {
    setActivePage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-wood-300 selection:text-wood-900 wood-pattern">
      {/* Toast alert popup */}
      {toastMessage && (
        <aside aria-label="Notifications" className="fixed top-24 right-5 z-50 bg-wood-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl border border-amberwood animate-bounce flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{toastMessage.message}</span>
        </aside>
      )}

      {/* Top Navbar */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Active Page View */}
      <main className="flex-1">
        {activePage === 'home' && (
          <Home
            setActivePage={setActivePage}
            onSelectProductDetail={handleSelectProductDetail}
          />
        )}

        {activePage === 'products' && (
          <Products
            onSelectProductDetail={handleSelectProductDetail}
          />
        )}

        {activePage === 'product-detail' && (
          <ProductDetail
            product={currentProduct}
            onBack={handleBackToGallery}
            onOpenQuote={openQuoteModal}
          />
        )}

        {activePage === 'materials' && (
          <Materials onOpenQuote={openQuoteModal} />
        )}

        {activePage === 'portfolio' && (
          <Portfolio onOpenQuote={openQuoteModal} />
        )}

        {activePage === 'about' && (
          <About onOpenQuote={openQuoteModal} />
        )}

        {activePage === 'contact' && (
          <Contact />
        )}

        {activePage === 'admin' && (
          <AdminDashboard />
        )}
      </main>

      {/* Interactive Quotation Modal */}
      <QuoteModal />

      {/* Quick Action Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ProductProvider>
        <AdminProvider>
          <MainContent />
        </AdminProvider>
      </ProductProvider>
    </LanguageProvider>
  );
}
