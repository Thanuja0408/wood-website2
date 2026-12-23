import React, { createContext, useContext, useState, useEffect } from 'react';
import { sampleProducts, sampleMaterials, sampleProjects } from '../data/woodData';

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('timbercraft_products');
    return saved ? JSON.parse(saved) : sampleProducts;
  });

  const [materials, setMaterials] = useState(() => {
    const saved = localStorage.getItem('timbercraft_materials_react');
    return saved ? JSON.parse(saved) : sampleMaterials;
  });

  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('timbercraft_projects_react');
    return saved ? JSON.parse(saved) : sampleProjects;
  });

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeWood, setActiveWood] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem('timbercraft_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('timbercraft_materials_react', JSON.stringify(materials));
  }, [materials]);

  useEffect(() => {
    localStorage.setItem('timbercraft_projects_react', JSON.stringify(projects));
  }, [projects]);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const openQuoteModal = (product = null) => {
    setSelectedProduct(product);
    setIsQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    setIsQuoteModalOpen(false);
  };

  const addProduct = (newProd) => {
    const item = { ...newProd, id: 'prod-' + Date.now(), createdAt: new Date().toISOString() };
    setProducts(prev => [item, ...prev]);
    showToast('Product added successfully!');
  };

  const updateProduct = (id, updatedFields) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields } : p));
    showToast('Product updated!');
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('Product deleted.');
  };

  const addMaterial = (newMat) => {
    const item = { ...newMat, id: 'mat-' + Date.now() };
    setMaterials(prev => [...prev, item]);
    showToast('Material added!');
  };

  const updateMaterial = (id, updatedFields) => {
    setMaterials(prev => prev.map(m => m.id === id ? { ...m, ...updatedFields } : m));
    showToast('Material updated!');
  };

  const deleteMaterial = (id) => {
    setMaterials(prev => prev.filter(m => m.id !== id));
    showToast('Material removed.');
  };

  const updateProject = (id, updatedFields) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields } : p));
    showToast('Project updated!');
  };

  return (
    <ProductContext.Provider value={{
      products,
      materials,
      projects,
      selectedProduct,
      setSelectedProduct,
      isQuoteModalOpen,
      openQuoteModal,
      closeQuoteModal,
      activeCategory,
      setActiveCategory,
      activeWood,
      setActiveWood,
      searchQuery,
      setSearchQuery,
      toastMessage,
      showToast,
      addProduct,
      updateProduct,
      deleteProduct,
      addMaterial,
      updateMaterial,
      deleteMaterial,
      updateProject
    }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProducts must be used within ProductProvider');
  return context;
}
