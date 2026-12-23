import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { useProducts } from '../context/ProductContext';
import {
  Lock,
  LogOut,
  Plus,
  Trash2,
  Edit,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
  FolderOpen,
  FileText,
  Search,
  ExternalLink,
  ShieldCheck,
  X
} from 'lucide-react';

export default function AdminDashboard() {
  const {
    isAdminLoggedIn,
    login,
    logout,
    quoteRequests,
    updateQuoteStatus,
    deleteQuoteRequest,
    customRequests,
    updateCustomRequestStatus,
    deleteCustomRequest
  } = useAdmin();

  const {
    products, addProduct, updateProduct, deleteProduct,
    materials, addMaterial, updateMaterial, deleteMaterial,
    projects, updateProject,
    showToast
  } = useProducts();

  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActiveTab] = useState('quotes'); // 'quotes', 'products', 'materials', 'projects'
  const [previewImage, setPreviewImage] = useState(null);

  // Add / Edit product modal state
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('doors');
  const [newProdPrice, setNewProdPrice] = useState(450);
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80');
  const [newProdWoods, setNewProdWoods] = useState('Teak (තේක්ක), Nadun (නැදුන්), Jak (කොස්)');

  // Add / Edit material modal state
  const [isMaterialModalOpen, setIsMaterialModalOpen] = useState(false);
  const [editingMaterialId, setEditingMaterialId] = useState(null);
  const [matName, setMatName] = useState('');
  const [matDurability, setMatDurability] = useState('Class 1 Durability');
  const [matDescription, setMatDescription] = useState('');
  const [matBestUses, setMatBestUses] = useState('Main Doors, Windows, Furniture');
  const [matImage, setMatImage] = useState('https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=80');

  const handleFileUploadToSetter = (e, setter) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setter(reader.result);
    reader.readAsDataURL(file);
  };

  const openNewProductModal = () => {
    setEditingProductId(null);
    setNewProdName('');
    setNewProdCategory('doors');
    setNewProdPrice(450);
    setNewProdDesc('');
    setNewProdImage('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80');
    setNewProdWoods('Teak (තේක්ක), Nadun (නැදුන්), Jak (කොස්)');
    setIsAddProductOpen(true);
  };

  const openEditProductModal = (prod) => {
    setEditingProductId(prod.id);
    setNewProdName(prod.name);
    setNewProdCategory(prod.category);
    setNewProdPrice(prod.basePrice);
    setNewProdDesc(prod.shortDescription || prod.fullDescription || '');
    setNewProdImage(prod.images?.[0] || '');
    setNewProdWoods((prod.woodTypes || []).join(', '));
    setIsAddProductOpen(true);
  };

  const openNewMaterialModal = () => {
    setEditingMaterialId(null);
    setMatName('');
    setMatDurability('Class 1 Durability');
    setMatDescription('');
    setMatBestUses('Main Doors, Windows, Beds');
    setMatImage('https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=80');
    setIsMaterialModalOpen(true);
  };

  const openEditMaterialModal = (mat) => {
    setEditingMaterialId(mat.id);
    setMatName(mat.name);
    setMatDurability(mat.durability);
    setMatDescription(mat.description);
    setMatBestUses((mat.bestUses || []).join(', '));
    setMatImage(mat.image);
    setIsMaterialModalOpen(true);
  };

  const handleSaveMaterial = (e) => {
    e.preventDefault();
    const payload = {
      name: matName,
      scientificName: 'Seasoned Hardwood',
      rating: 5,
      durability: matDurability,
      hardness: '1,200+ lbf (Janka)',
      grain: 'Natural solid hardwood grain',
      color: 'Rich natural timber tone',
      termiteResistance: 'High natural resistance',
      bestUses: matBestUses.split(',').map(s => s.trim()).filter(Boolean),
      image: matImage,
      description: matDescription
    };

    if (editingMaterialId) {
      updateMaterial(editingMaterialId, payload);
    } else {
      addMaterial(payload);
    }
    setIsMaterialModalOpen(false);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const success = login(passwordInput);
    if (!success) {
      setLoginError(true);
    } else {
      setLoginError(false);
      setPasswordInput('');
    }
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;

    const categoryNames = {
      doors: 'Doors',
      windows: 'Windows',
      frames: 'Door Frames',
      beds: 'Beds',
      other: 'Other Furniture'
    };

    const payload = {
      name: newProdName,
      category: newProdCategory,
      categoryName: categoryNames[newProdCategory] || 'Wood Item',
      basePrice: Number(newProdPrice),
      shortDescription: newProdDesc || 'Handcrafted solid wood item manufactured to custom dimensions.',
      fullDescription: newProdDesc || 'Manufactured with vacuum kiln-seasoned hardwoods and traditional mortise joinery.',
      images: [newProdImage],
      woodTypes: newProdWoods.split(',').map(w => w.trim()).filter(Boolean),
      isFeatured: false,
      availableFinishes: ['Natural Matte Oil', 'Satin Polyurethane']
    };

    if (editingProductId) {
      updateProduct(editingProductId, payload);
    } else {
      addProduct(payload);
    }

    setIsAddProductOpen(false);
    setEditingProductId(null);
    setNewProdName('');
    setNewProdDesc('');
  };

  // If not logged in, show Password Protected Screen
  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white rounded-3xl border border-wood-200 shadow-xl text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-wood-900 text-amberwood flex items-center justify-center mx-auto shadow-md">
          <Lock className="w-8 h-8" />
        </div>
        <div>
          <h1 className="font-serif text-2xl font-bold text-wood-950">
            Heritage Woodcraft Admin
          </h1>
          <p className="text-xs text-wood-500 mt-1">
            Enter master administrative credentials to manage quotes & inventory.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="password"
              placeholder="Enter admin password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full px-4 py-3 border border-wood-300 rounded-xl text-sm focus:border-amberwood focus:ring-1 focus:ring-amberwood outline-none text-center"
              autoFocus
              required
            />
          </div>

          {loginError && (
            <p className="text-xs text-red-600 font-semibold">
              Incorrect administrative password.
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-wood-800 hover:bg-wood-900 text-white font-semibold rounded-xl text-sm shadow transition"
          >
            Access Dashboard
          </button>
        </form>

        <p className="text-[11px] text-wood-400">
          Protected route • Secure session storage
        </p>
      </div>
    );
  }

  // Statistics counters
  const totalQuotes = quoteRequests.length;
  const newQuotes = quoteRequests.filter(q => q.status === 'New').length;
  const totalCustom = customRequests.length;
  const totalCatalog = products.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-wood-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
              Administrative Control Panel
            </span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-wood-950 mt-1">
            Heritage Woodcraft Portal
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddProductOpen(true)}
            className="px-4 py-2 bg-wood-800 hover:bg-wood-900 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow transition"
          >
            <Plus className="w-4 h-4 text-amberwood" />
            <span>Add New Product</span>
          </button>
          <button
            onClick={logout}
            className="px-3.5 py-2 border border-wood-300 hover:bg-wood-100 text-wood-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-wood-200 shadow-sm">
          <span className="text-[11px] uppercase font-bold text-wood-500 block">Total Quotes</span>
          <span className="text-3xl font-serif font-bold text-wood-900 mt-1 block">{totalQuotes}</span>
          <span className="text-xs text-amberwood font-semibold mt-1 block">{newQuotes} New Pending</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-wood-200 shadow-sm">
          <span className="text-[11px] uppercase font-bold text-wood-500 block">Bespoke Inquiries</span>
          <span className="text-3xl font-serif font-bold text-wood-900 mt-1 block">{totalCustom}</span>
          <span className="text-xs text-emerald-600 font-semibold mt-1 block">Customer Blueprints</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-wood-200 shadow-sm">
          <span className="text-[11px] uppercase font-bold text-wood-500 block">Active Designs</span>
          <span className="text-3xl font-serif font-bold text-wood-900 mt-1 block">{totalCatalog}</span>
          <span className="text-xs text-wood-600 mt-1 block">In Online Gallery</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-wood-200 shadow-sm">
          <span className="text-[11px] uppercase font-bold text-wood-500 block">System Status</span>
          <span className="text-lg font-serif font-bold text-emerald-700 mt-2 block">All Systems Active</span>
          <span className="text-xs text-wood-400 block">Automated Email Alerts</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap border-b border-wood-200 gap-6 text-sm font-semibold">
        <button
          onClick={() => setActiveTab('quotes')}
          className={`pb-3 transition relative ${
            activeTab === 'quotes'
              ? 'text-amberwood border-b-2 border-amberwood'
              : 'text-wood-600 hover:text-wood-900'
          }`}
        >
          Quote Requests ({quoteRequests.length})
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`pb-3 transition relative ${
            activeTab === 'products'
              ? 'text-amberwood border-b-2 border-amberwood'
              : 'text-wood-600 hover:text-wood-900'
          }`}
        >
          Designs &amp; Products ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('materials')}
          className={`pb-3 transition relative ${
            activeTab === 'materials'
              ? 'text-amberwood border-b-2 border-amberwood'
              : 'text-wood-600 hover:text-wood-900'
          }`}
        >
          Materials ({materials.length})
        </button>

        <button
          onClick={() => setActiveTab('projects')}
          className={`pb-3 transition relative ${
            activeTab === 'projects'
              ? 'text-amberwood border-b-2 border-amberwood'
              : 'text-wood-600 hover:text-wood-900'
          }`}
        >
          Completed Projects ({projects.length})
        </button>
      </div>

      {/* TAB 1: QUOTE REQUESTS */}
      {activeTab === 'quotes' && (
        <div className="bg-white rounded-2xl border border-wood-200 overflow-hidden shadow-sm">
          <div className="p-4 bg-wood-50 border-b border-wood-200 font-bold text-xs text-wood-700 uppercase">
            Customer Woodwork Quotation Submissions
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-wood-100 text-wood-700 uppercase font-bold text-[10px] tracking-wider border-b border-wood-200">
                <tr>
                  <th className="p-3.5">Customer</th>
                  <th className="p-3.5">Item & Category</th>
                  <th className="p-3.5">Dimensions & Wood</th>
                  <th className="p-3.5">Estimated $</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wood-100">
                {quoteRequests.map((q) => (
                  <tr key={q.id} className="hover:bg-wood-50/70 transition">
                    <td className="p-3.5">
                      <strong className="text-wood-900 block font-semibold">{q.customerName}</strong>
                      <a href={`tel:${q.phone}`} className="text-amberwood block">{q.phone}</a>
                      <span className="text-wood-500 block text-[11px]">{q.email}</span>
                    </td>
                    <td className="p-3.5">
                      <span className="font-semibold text-wood-900 block">{q.productName}</span>
                      <span className="text-[11px] text-wood-500 uppercase">{q.category}</span>
                    </td>
                    <td className="p-3.5">
                      <div className="font-mono text-wood-800">
                        {q.dimensions?.width}W × {q.dimensions?.height}H × {q.dimensions?.thickness}T ({q.dimensions?.unit})
                      </div>
                      <span className="text-amberwood font-semibold block">{q.selectedWood}</span>
                      <span className="text-[11px] text-wood-500">{q.finish}</span>
                    </td>
                    <td className="p-3.5 font-bold text-wood-900">
                      ${q.estimatedPrice}
                    </td>
                    <td className="p-3.5">
                      <select
                        value={q.status}
                        onChange={(e) => updateQuoteStatus(q.id, e.target.value)}
                        className={`text-xs font-bold px-2 py-1 rounded-lg border outline-none cursor-pointer ${
                          q.status === 'New'
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : q.status === 'In Progress'
                            ? 'bg-blue-50 text-blue-800 border-blue-300'
                            : q.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : 'bg-gray-100 text-gray-700 border-gray-300'
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="p-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <a
                          href={`https://wa.me/${q.phone.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition"
                          title="Open WhatsApp Chat"
                        >
                          <i className="fa-brands fa-whatsapp text-sm"></i>
                        </a>
                        <button
                          onClick={() => deleteQuoteRequest(q.id)}
                          className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                          title="Delete Request"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: CUSTOM DESIGN REQUESTS */}
      {activeTab === 'custom-requests' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {customRequests.map((req) => (
              <div
                key={req.id}
                className="bg-white rounded-2xl border border-wood-200 p-6 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 border-b border-wood-100 pb-3">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-amberwood block">
                        Bespoke Blueprint #{req.id}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-wood-950">
                        {req.itemType}
                      </h3>
                    </div>
                    <select
                      value={req.status}
                      onChange={(e) => updateCustomRequestStatus(req.id, e.target.value)}
                      className={`text-xs font-bold px-2 py-1 rounded-lg border outline-none cursor-pointer ${
                        req.status === 'New'
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : req.status === 'In Progress'
                          ? 'bg-blue-50 text-blue-800 border-blue-300'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      }`}
                    >
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs mt-3 bg-wood-50 p-3 rounded-xl">
                    <div>
                      <span className="font-bold text-wood-700 block">Customer:</span>
                      <span className="text-wood-900">{req.customerName}</span>
                    </div>
                    <div>
                      <span className="font-bold text-wood-700 block">Phone / WA:</span>
                      <a href={`tel:${req.phone}`} className="text-amberwood">{req.phone}</a>
                    </div>
                    <div>
                      <span className="font-bold text-wood-700 block">Preferred Wood:</span>
                      <span className="text-wood-900">{req.preferredWood}</span>
                    </div>
                    <div>
                      <span className="font-bold text-wood-700 block">Budget:</span>
                      <span className="text-wood-900 font-semibold">{req.budgetRange}</span>
                    </div>
                  </div>

                  <div className="mt-3 text-xs">
                    <span className="font-bold text-wood-700 block mb-1">Customer Description:</span>
                    <p className="text-wood-600 bg-wood-100/50 p-2.5 rounded-lg italic">
                      "{req.description}"
                    </p>
                  </div>

                  {req.referenceImage && (
                    <div className="mt-3">
                      <span className="font-bold text-xs text-wood-700 block mb-1">Attached Reference:</span>
                      <div
                        onClick={() => setPreviewImage(req.referenceImage)}
                        className="cursor-pointer relative rounded-xl overflow-hidden border border-wood-200 h-28 bg-wood-100 group"
                      >
                        <img src={req.referenceImage} alt="Reference" className="w-full h-full object-cover group-hover:scale-105 transition" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs opacity-0 group-hover:opacity-100 transition">
                          Click to enlarge
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-wood-100 flex items-center justify-between">
                  <a
                    href={`https://wa.me/${req.phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5"
                  >
                    <i className="fa-brands fa-whatsapp text-sm"></i>
                    <span>Contact via WhatsApp</span>
                  </a>

                  <button
                    onClick={() => deleteCustomRequest(req.id)}
                    className="text-xs text-red-600 hover:text-red-700 flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PRODUCTS CATALOG MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-wood-200 overflow-hidden shadow-sm">
            <div className="p-4 bg-wood-50 border-b border-wood-200 flex items-center justify-between">
              <span className="font-bold text-xs text-wood-700 uppercase">
                Active Product Inventory ({products.length} Items)
              </span>
              <button
                onClick={openNewProductModal}
                className="px-3 py-1.5 bg-wood-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Design</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-wood-100 text-wood-700 uppercase font-bold text-[10px] tracking-wider border-b border-wood-200">
                  <tr>
                    <th className="p-3.5">Image & Name</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Base Price</th>
                    <th className="p-3.5">Wood Species</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-wood-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-wood-50/70 transition">
                      <td className="p-3.5 flex items-center gap-3">
                        <img src={p.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover border border-wood-200" />
                        <div>
                          <strong className="text-wood-900 block font-semibold">{p.name}</strong>
                          <span className="text-[11px] text-wood-500 line-clamp-1">{p.shortDescription}</span>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <span className="bg-wood-100 text-wood-800 font-semibold px-2 py-0.5 rounded text-[11px]">
                          {p.categoryName}
                        </span>
                      </td>
                      <td className="p-3.5 font-bold text-wood-900">
                        ${p.basePrice}
                      </td>
                      <td className="p-3.5 text-wood-600 text-[11px]">
                        {p.woodTypes?.join(', ')}
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditProductModal(p)}
                            className="p-1.5 rounded-lg bg-wood-100 text-wood-800 hover:bg-wood-200 transition"
                            title="Edit Design"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                            title="Delete Design"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: MATERIALS MANAGEMENT */}
      {activeTab === 'materials' && (
        <div className="bg-white rounded-2xl border border-wood-200 overflow-hidden shadow-sm">
          <div className="p-4 bg-wood-50 border-b border-wood-200 flex items-center justify-between">
            <span className="font-bold text-xs text-wood-700 uppercase">Wood Materials ({materials.length})</span>
            <button onClick={openNewMaterialModal} className="px-3 py-1.5 bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /> <span>Add Material</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-wood-100 text-wood-700 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-3.5">Material &amp; Photo</th>
                  <th className="p-3.5">Durability</th>
                  <th className="p-3.5">Best Uses</th>
                  <th className="p-3.5 text-right">Edit / Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-wood-100">
                {materials.map((m) => (
                  <tr key={m.id} className="hover:bg-wood-50/70">
                    <td className="p-3.5 flex items-center gap-3">
                      <img src={m.image} alt="" className="w-12 h-12 rounded-lg object-cover border border-wood-200" />
                      <div>
                        <strong className="text-wood-900 block font-semibold">{m.name}</strong>
                        <span className="text-[11px] text-wood-500 line-clamp-1">{m.description}</span>
                      </div>
                    </td>
                    <td className="p-3.5 text-amberwood font-semibold">{m.durability}</td>
                    <td className="p-3.5 text-wood-600">{(m.bestUses || []).join(', ')}</td>
                    <td className="p-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEditMaterialModal(m)} className="p-1.5 rounded-lg bg-wood-100 text-wood-800 hover:bg-wood-200"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => deleteMaterial(m.id)} className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: COMPLETED PROJECTS EDITOR */}
      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj) => (
            <div key={proj.id} className="bg-white rounded-2xl border border-wood-200 p-5 shadow-sm space-y-3 text-xs">
              <strong className="font-serif text-base text-wood-900 block">{proj.title}</strong>
              <div>
                <label className="font-bold block mb-1">Project Title</label>
                <input type="text" value={proj.title} onChange={(e) => updateProject(proj.id, { title: e.target.value })} className="w-full px-3 py-1.5 border rounded-lg" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold block mb-1">Client / Location</label>
                  <input type="text" value={proj.client} onChange={(e) => updateProject(proj.id, { client: e.target.value })} className="w-full px-3 py-1.5 border rounded-lg" />
                </div>
                <div>
                  <label className="font-bold block mb-1">Hardwood Used</label>
                  <input type="text" value={proj.woodUsed} onChange={(e) => updateProject(proj.id, { woodUsed: e.target.value })} className="w-full px-3 py-1.5 border rounded-lg" />
                </div>
              </div>
              <div>
                <label className="font-bold block mb-1">Summary</label>
                <textarea rows="2" value={proj.summary} onChange={(e) => updateProject(proj.id, { summary: e.target.value })} className="w-full px-3 py-1.5 border rounded-lg" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold block mb-1">Workshop Photo (Upload)</label>
                  <input type="file" accept="image/*" onChange={(e) => handleFileUploadToSetter(e, (url) => updateProject(proj.id, { beforeImg: url }))} className="w-full" />
                </div>
                <div>
                  <label className="font-bold block mb-1">Finished Photo (Upload)</label>
                  <input type="file" accept="image/*" onChange={(e) => handleFileUploadToSetter(e, (url) => updateProject(proj.id, { afterImg: url }))} className="w-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Add / Edit Product */}
      {isAddProductOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-wood-200 space-y-4">
            <div className="flex items-center justify-between border-b border-wood-100 pb-3">
              <h3 className="font-serif text-xl font-bold text-wood-900">{editingProductId ? 'Edit Design Item' : 'Add New Design Item'}</h3>
              <button onClick={() => setIsAddProductOpen(false)}>
                <X className="w-5 h-5 text-wood-400" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-wood-700 block mb-1">Item Title *</label>
                <input
                  type="text"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="E.g. Heritage Carved Temple Door"
                  className="w-full px-3 py-2 border rounded-lg focus:border-amberwood outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-wood-700 block mb-1">Category *</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg bg-white outline-none"
                  >
                    <option value="doors">Doors</option>
                    <option value="windows">Windows</option>
                    <option value="frames">Door Frames</option>
                    <option value="beds">Beds</option>
                    <option value="other">Other Furniture</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-wood-700 block mb-1">Base Price ($) *</label>
                  <input
                    type="number"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-wood-700 block mb-1">Hardwood Species (comma separated)</label>
                <input
                  type="text"
                  value={newProdWoods}
                  onChange={(e) => setNewProdWoods(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg outline-none"
                />
              </div>

              <div className="bg-wood-50 p-3 rounded-xl border border-wood-200 space-y-2">
                <label className="font-bold text-wood-700 block">Design Photo (Upload from device or paste URL)</label>
                <input
                  type="text"
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full px-3 py-1.5 border rounded-lg bg-white outline-none"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUploadToSetter(e, setNewProdImage)}
                  className="w-full text-xs"
                />
                {newProdImage && (
                  <img src={newProdImage} alt="Preview" className="h-20 w-32 object-cover rounded-lg border border-wood-200" />
                )}
              </div>

              <div>
                <label className="font-bold text-wood-700 block mb-1">Description</label>
                <textarea
                  rows="3"
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  placeholder="Architectural features, grain quality, joinery details..."
                  className="w-full px-3 py-2 border rounded-lg outline-none"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddProductOpen(false)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-wood-800 text-white font-semibold rounded-lg shadow"
                >
                  {editingProductId ? 'Update Design' : 'Save Design'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add / Edit Material */}
      {isMaterialModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-wood-200 space-y-4">
            <div className="flex items-center justify-between border-b border-wood-100 pb-3">
              <h3 className="font-serif text-xl font-bold text-wood-900">{editingMaterialId ? 'Edit Wood Material' : 'Add Wood Material'}</h3>
              <button onClick={() => setIsMaterialModalOpen(false)}>
                <X className="w-5 h-5 text-wood-400" />
              </button>
            </div>
            <form onSubmit={handleSaveMaterial} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-wood-700 block mb-1">Material Name *</label>
                <input type="text" value={matName} onChange={(e) => setMatName(e.target.value)} required className="w-full px-3 py-2 border rounded-lg outline-none" />
              </div>
              <div>
                <label className="font-bold text-wood-700 block mb-1">Durability *</label>
                <input type="text" value={matDurability} onChange={(e) => setMatDurability(e.target.value)} required className="w-full px-3 py-2 border rounded-lg outline-none" />
              </div>
              <div>
                <label className="font-bold text-wood-700 block mb-1">Best Uses (comma separated)</label>
                <input type="text" value={matBestUses} onChange={(e) => setMatBestUses(e.target.value)} className="w-full px-3 py-2 border rounded-lg outline-none" />
              </div>
              <div className="bg-wood-50 p-3 rounded-xl border border-wood-200 space-y-2">
                <label className="font-bold text-wood-700 block">Material Photo (Upload or URL)</label>
                <input type="text" value={matImage} onChange={(e) => setMatImage(e.target.value)} className="w-full px-3 py-1.5 border rounded-lg bg-white outline-none" />
                <input type="file" accept="image/*" onChange={(e) => handleFileUploadToSetter(e, setMatImage)} className="w-full text-xs" />
                {matImage && <img src={matImage} alt="Preview" className="h-20 w-32 object-cover rounded-lg border border-wood-200" />}
              </div>
              <div>
                <label className="font-bold text-wood-700 block mb-1">Description *</label>
                <textarea rows="3" value={matDescription} onChange={(e) => setMatDescription(e.target.value)} required className="w-full px-3 py-2 border rounded-lg outline-none" />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setIsMaterialModalOpen(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-emerald-700 text-white font-semibold rounded-lg shadow">Save Material</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Reference Image Full Preview */}
      {previewImage && (
        <div
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-3xl max-h-[90vh]">
            <img src={previewImage} alt="Blueprint reference" className="max-w-full max-h-[85vh] object-contain rounded-xl" />
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-10 right-0 text-white font-bold text-sm bg-black/60 px-3 py-1 rounded"
            >
              Close [ESC]
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
