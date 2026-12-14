import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAdmin } from '../context/AdminContext';
import { useProducts } from '../context/ProductContext';
import { apiService } from '../services/api';
import { businessInfo } from '../data/woodData';
import {
  UploadCloud,
  CheckCircle,
  Sparkles,
  Send,
  FileText,
  Image as ImageIcon,
  ShieldCheck,
  X
} from 'lucide-react';

export default function CustomDesignRequest() {
  const { t } = useLanguage();
  const { addCustomRequest } = useAdmin();
  const { showToast } = useProducts();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [itemType, setItemType] = useState('Custom Main Pivot Door');
  const [dimensions, setDimensions] = useState('');
  const [preferredWood, setPreferredWood] = useState('Ceylon Teak (තේක්ක)');
  const [budgetRange, setBudgetRange] = useState('$1,000 - $2,500');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('File size exceeds 10MB limit.');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerName || !phone || !email || !description) {
      alert('Please fill out all required fields marked with *');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      customerName,
      phone,
      email,
      itemType,
      dimensions,
      preferredWood,
      budgetRange,
      description,
      referenceImage: imagePreview || 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80'
    };

    // Store in admin state
    addCustomRequest(payload);

    // Call backend API (with FormData for real file if available)
    const formData = new FormData();
    formData.append('customerName', customerName);
    formData.append('phone', phone);
    formData.append('email', email);
    formData.append('itemType', itemType);
    formData.append('dimensions', dimensions);
    formData.append('preferredWood', preferredWood);
    formData.append('budgetRange', budgetRange);
    formData.append('description', description);
    if (imageFile) {
      formData.append('referenceImageFile', imageFile);
    }

    await apiService.submitCustomRequest(formData);

    setIsSubmitting(false);
    setIsSuccess(true);
    showToast('Custom design inquiry received!');
  };

  const handleWhatsAppInquiry = () => {
    const text = `Hello ${businessInfo.name}! I have a custom bespoke design inquiry:
- Client Name: ${customerName || 'Inquirer'}
- Item Type: ${itemType}
- Dimensions: ${dimensions || 'To be measured'}
- Wood Preference: ${preferredWood}
- Budget Range: ${budgetRange}
- Concept Details: ${description || 'Custom blueprint'}
I would like to discuss fabrication feasibility!`;

    window.open(`https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fadeIn">
      
      {/* Title Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-wood-200 text-wood-800 text-xs font-semibold uppercase">
          <Sparkles className="w-3.5 h-3.5 text-amberwood" />
          <span>Bespoke Engineering</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-wood-950">
          {t.customRequest.title}
        </h1>
        <p className="text-sm sm:text-base text-wood-600 max-w-2xl mx-auto">
          {t.customRequest.subtitle}
        </p>
      </div>

      {isSuccess ? (
        /* Confirmation Screen */
        <div className="bg-white rounded-3xl p-8 sm:p-14 text-center border border-wood-200 shadow-xl space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-wood-900">
            {t.customRequest.successTitle}
          </h2>
          <p className="text-sm text-wood-600 max-w-lg mx-auto leading-relaxed">
            {t.customRequest.successDesc} We will study the structural specifications, timber board-footage, and joinery feasibility.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={handleWhatsAppInquiry}
              className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow"
            >
              <i className="fa-brands fa-whatsapp text-lg"></i>
              <span>Discuss Directly on WhatsApp</span>
            </button>
            <button
              onClick={() => setIsSuccess(false)}
              className="px-6 py-3.5 rounded-xl bg-wood-100 hover:bg-wood-200 text-wood-800 font-semibold text-sm transition"
            >
              Submit Another Custom Request
            </button>
          </div>
        </div>
      ) : (
        /* The Custom Request Form */
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border border-wood-200 shadow-lg space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                {t.customRequest.fullName} *
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="E.g. Shantha Perera"
                className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm focus:border-amberwood outline-none"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                {t.customRequest.phone} *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+94 77 123 4567"
                className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm focus:border-amberwood outline-none"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                {t.customRequest.email} *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm focus:border-amberwood outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                {t.customRequest.itemType} *
              </label>
              <select
                value={itemType}
                onChange={(e) => setItemType(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm bg-white font-medium focus:border-amberwood outline-none cursor-pointer"
              >
                <option value="Custom Main Pivot Door">Custom Main Pivot Door</option>
                <option value="Traditional Hand-Carved Door">Traditional Hand-Carved Door</option>
                <option value="Colonial Louvered Windows">Colonial Louvered Windows</option>
                <option value="Architectural Door Frames (උළුවහු)">Architectural Door Frames (උළුවහු)</option>
                <option value="Bespoke Platform / Canopy Bed">Bespoke Platform / Canopy Bed</option>
                <option value="Live Edge Dining Table Slab">Live Edge Dining Table Slab</option>
                <option value="Custom Kitchen Cabinetry / Island">Custom Kitchen Cabinetry / Island</option>
                <option value="Spiral Staircase / Balustrade">Spiral Staircase / Balustrade</option>
                <option value="Other Bespoke Wood Item">Other Bespoke Wood Item</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                {t.customRequest.dimensions}
              </label>
              <input
                type="text"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder="E.g. 8ft Height × 4ft Width, 2.5 inch thick"
                className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm focus:border-amberwood outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                {t.customRequest.preferredWood}
              </label>
              <select
                value={preferredWood}
                onChange={(e) => setPreferredWood(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm bg-white font-medium focus:border-amberwood outline-none cursor-pointer"
              >
                <option value="Ceylon Teak (තේක්ක)">Ceylon Teak (තේක්ක)</option>
                <option value="Ceylon Nadun (නැදුන්)">Ceylon Nadun (නැදුන්)</option>
                <option value="Ceylon Jak / Kos (කොස්)">Ceylon Jak / Kos (කොස්)</option>
                <option value="Honduras Mahogany (මහෝගනී)">Honduras Mahogany (මහෝගනී)</option>
                <option value="Mara (මාර)">Mara (මාර)</option>
                <option value="Open to recommendations by Master Carpenter">Open to recommendations by Master Carpenter</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                {t.customRequest.budgetRange}
              </label>
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm bg-white font-medium focus:border-amberwood outline-none cursor-pointer"
              >
                <option value="Under $500">Under $500</option>
                <option value="$500 - $1,000">$500 - $1,000</option>
                <option value="$1,000 - $2,500">$1,000 - $2,500</option>
                <option value="$2,500 - $5,000">$2,500 - $5,000</option>
                <option value="$5,000+ (High-End Luxury / Full House Joinery)">$5,000+ (High-End Luxury / Full House Joinery)</option>
                <option value="Flexible / Please provide itemized options">Flexible / Please provide itemized options</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
              {t.customRequest.description} *
            </label>
            <textarea
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your design, specific hardware requirements (brass, stainless steel, hidden pivots), edge profiles, glass inserts, or where this item will be installed..."
              className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm focus:border-amberwood outline-none leading-relaxed"
              required
            ></textarea>
          </div>

          {/* Image / Blueprint Upload */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
              {t.customRequest.uploadLabel}
            </label>
            
            {imagePreview ? (
              <div className="relative rounded-2xl overflow-hidden border border-wood-300 max-w-sm">
                <img src={imagePreview} alt="Uploaded sketch preview" className="w-full h-48 object-cover" />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 shadow"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="p-2 bg-wood-900 text-white text-[11px] truncate px-3">
                  {imageFile ? imageFile.name : 'Attached reference image'}
                </div>
              </div>
            ) : (
              <label className="border-2 border-dashed border-wood-300 hover:border-amberwood rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center cursor-pointer bg-wood-50/50 hover:bg-wood-100/50 transition">
                <UploadCloud className="w-10 h-10 text-amberwood mb-2" />
                <span className="text-sm font-semibold text-wood-800">
                  Click to browse photo, architectural elevation, or CAD render
                </span>
                <span className="text-xs text-wood-500 mt-1">
                  Supports PNG, JPG, WEBP, PDF up to 10MB
                </span>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Submit Row */}
          <div className="pt-4 border-t border-wood-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-wood-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>We respect intellectual property. Your sketches remain 100% confidential.</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-wood-800 hover:bg-wood-900 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg transition disabled:opacity-50"
            >
              <Send className="w-4 h-4 text-amberwood" />
              <span>{isSubmitting ? 'Submitting Design...' : t.customRequest.submitBtn}</span>
            </button>
          </div>

        </form>
      )}

    </div>
  );
}
