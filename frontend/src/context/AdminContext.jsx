import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext();

const initialQuotes = [
  {
    id: 'quote-101',
    customerName: 'Sunil Perera',
    phone: '+94 77 987 6543',
    email: 'sunil.perera@gmail.com',
    productId: 'door-01',
    productName: 'Architectural Teak Pivot Entry Door',
    category: 'doors',
    dimensions: { width: 48, height: 96, thickness: 2.25, unit: 'inches' },
    selectedWood: 'Teak (තේක්ක)',
    finish: 'Natural Matte Oil',
    extraNotes: 'Need German pivot hardware and heavy brass handles included. Delivery to Kandy.',
    estimatedPrice: 850,
    status: 'New',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'quote-102',
    customerName: 'Anoma Jayasinghe',
    phone: '+94 71 555 1212',
    email: 'anoma.j@sltnet.lk',
    productId: 'bed-01',
    productName: 'Minimalist Floating Teak King Platform Bed',
    category: 'beds',
    dimensions: { width: 76, height: 42, thickness: 80, unit: 'inches' },
    selectedWood: 'Nadun (නැදුන්)',
    finish: 'Satin Polyurethane',
    extraNotes: 'Would like matching bedside floating ledges with hidden wireless phone charger cutouts.',
    estimatedPrice: 1350,
    status: 'In Progress',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  }
];

const initialCustomRequests = [
  {
    id: 'req-201',
    customerName: 'Dhammika Fernando',
    phone: '+94 77 345 6789',
    email: 'dhammika@fernando.design',
    itemType: 'Curved Grand Staircase Railing & Newel Post',
    dimensions: 'Approx 14 steps, 36 inch balustrade height',
    preferredWood: 'Nadun (නැදුන්) or Ceylon Teak',
    budgetRange: '$2,500 - $4,000',
    description: 'Looking to build a continuous spiral balustrade handrail with fluted spindle balusters inspired by a boutique hotel in Nuwara Eliya.',
    referenceImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    status: 'In Progress',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  }
];

export function AdminProvider({ children }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem('timbercraft_admin_auth') === 'true';
  });

  const [quoteRequests, setQuoteRequests] = useState(() => {
    const saved = localStorage.getItem('timbercraft_quotes');
    return saved ? JSON.parse(saved) : initialQuotes;
  });

  const [customRequests, setCustomRequests] = useState(() => {
    const saved = localStorage.getItem('timbercraft_custom_requests');
    return saved ? JSON.parse(saved) : initialCustomRequests;
  });

  useEffect(() => {
    localStorage.setItem('timbercraft_quotes', JSON.stringify(quoteRequests));
  }, [quoteRequests]);

  useEffect(() => {
    localStorage.setItem('timbercraft_custom_requests', JSON.stringify(customRequests));
  }, [customRequests]);

  const login = (password) => {
    // Default admin password
    if (password === 'admin123' || password === 'woodcraft2026!') {
      setIsAdminLoggedIn(true);
      localStorage.setItem('timbercraft_admin_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('timbercraft_admin_auth');
  };

  const addQuoteRequest = (quote) => {
    const item = {
      ...quote,
      id: 'quote-' + Date.now(),
      status: 'New',
      createdAt: new Date().toISOString()
    };
    setQuoteRequests(prev => [item, ...prev]);
  };

  const updateQuoteStatus = (id, newStatus) => {
    setQuoteRequests(prev =>
      prev.map(q => q.id === id ? { ...q, status: newStatus, updatedAt: new Date().toISOString() } : q)
    );
  };

  const deleteQuoteRequest = (id) => {
    setQuoteRequests(prev => prev.filter(q => q.id !== id));
  };

  const addCustomRequest = (req) => {
    const item = {
      ...req,
      id: 'req-' + Date.now(),
      status: 'New',
      createdAt: new Date().toISOString()
    };
    setCustomRequests(prev => [item, ...prev]);
  };

  const updateCustomRequestStatus = (id, newStatus) => {
    setCustomRequests(prev =>
      prev.map(r => r.id === id ? { ...r, status: newStatus, updatedAt: new Date().toISOString() } : r)
    );
  };

  const deleteCustomRequest = (id) => {
    setCustomRequests(prev => prev.filter(r => r.id !== id));
  };

  return (
    <AdminContext.Provider value={{
      isAdminLoggedIn,
      login,
      logout,
      quoteRequests,
      addQuoteRequest,
      updateQuoteStatus,
      deleteQuoteRequest,
      customRequests,
      addCustomRequest,
      updateCustomRequestStatus,
      deleteCustomRequest
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within AdminProvider');
  return context;
}
