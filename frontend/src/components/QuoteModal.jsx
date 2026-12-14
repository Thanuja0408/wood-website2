import React, { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import { useAdmin } from '../context/AdminContext';
import { X, UploadCloud, Sliders } from 'lucide-react';

const WHATSAPP_TARGET_NUMBER = '94774246008';

const categoryLabels = {
  doors: 'Door / දොර',
  windows: 'Window / ජනේලය',
  frames: 'Frame / රාමුව (උළුවහු)',
  beds: 'Bed / ඇඳ',
  other: 'Other Furniture / වෙනත් ගෘහභාණ්ඩ'
};

export default function QuoteModal() {
  const { isQuoteModalOpen, closeQuoteModal, selectedProduct, products, showToast } = useProducts();
  const { addQuoteRequest } = useAdmin();

  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('doors');
  const [frameSubType, setFrameSubType] = useState('Door Frame / දොර රාමුව');
  const [louverType, setLouverType] = useState('No Louvers (Standard Frame) / ලුවර් රහිත (සාමාන්‍ය රාමුව)');
  const [unit, setUnit] = useState('inches');
  const [width, setWidth] = useState(36);
  const [height, setHeight] = useState(84);
  const [thickness, setThickness] = useState(1.75);
  const [selectedWood, setSelectedWood] = useState('Teak (තේක්ක)');
  const [designMode, setDesignMode] = useState('website');
  const [selectedDesignId, setSelectedDesignId] = useState('');
  const [uploadedPhoto, setUploadedPhoto] = useState('');
  const [extraNotes, setExtraNotes] = useState('');

  useEffect(() => {
    if (selectedProduct) {
      setCategory(selectedProduct.category || 'doors');
      setWidth(selectedProduct.defaultDimensions?.width || 36);
      setHeight(selectedProduct.defaultDimensions?.height || 84);
      setThickness(selectedProduct.defaultDimensions?.thickness || 1.75);
      setUnit(selectedProduct.defaultDimensions?.unit === 'feet' ? 'feet' : 'inches');
      if (selectedProduct.woodTypes?.length > 0) {
        setSelectedWood(selectedProduct.woodTypes[0]);
      }
      setDesignMode('website');
      setSelectedDesignId(selectedProduct.id);
    } else {
      const defaultItem = products.find(p => p.category === category) || products[0];
      if (defaultItem) setSelectedDesignId(defaultItem.id);
    }
  }, [selectedProduct, isQuoteModalOpen]);

  if (!isQuoteModalOpen) return null;

  const categoryProducts = products.filter(p => p.category === category);
  const designOptions = categoryProducts.length > 0 ? categoryProducts : products;
  const activeWebsiteDesign = products.find(p => p.id === selectedDesignId) || designOptions[0];

  const handleUnitChange = (newUnit) => {
    if (newUnit === unit) return;
    if (unit === 'inches' && newUnit === 'feet') {
      setWidth(Number((width / 12).toFixed(2)));
      setHeight(Number((height / 12).toFixed(2)));
      setThickness(Number((thickness / 12).toFixed(2)));
    } else if (unit === 'feet' && newUnit === 'inches') {
      setWidth(Number((width * 12).toFixed(1)));
      setHeight(Number((height * 12).toFixed(1)));
      setThickness(Number((thickness * 12).toFixed(2)));
    }
    setUnit(newUnit);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setUploadedPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const generatePdf = (quoteData) => {
    if (!window.jspdf || !window.jspdf.jsPDF) return null;
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    doc.setFillColor(50, 32, 16);
    doc.rect(0, 0, 210, 34, 'F');
    doc.setTextColor(250, 246, 240);
    doc.setFontSize(20);
    doc.text('Heritage Woodcraft Studio', 15, 16);
    doc.setFontSize(10);
    doc.setTextColor(200, 125, 50);
    doc.text('QUOTATION REQUEST DOCUMENT | +94 77 424 6008', 15, 25);

    doc.setTextColor(30, 20, 10);
    doc.setFontSize(11);
    let y = 48;

    const addLine = (label, value) => {
      doc.setFont(undefined, 'bold');
      doc.text(label, 15, y);
      doc.setFont(undefined, 'normal');
      const wrapped = doc.splitTextToSize(String(value || '-'), 115);
      doc.text(wrapped, 75, y);
      y += Math.max(8, wrapped.length * 6) + 2;
    };

    addLine('1. Name:', quoteData.customerName);
    addLine('2. Address:', quoteData.address);
    addLine('3. Phone Number:', quoteData.phone);
    addLine('4. Product Category:', categoryLabels[quoteData.category] || quoteData.category);
    if (quoteData.category === 'frames') {
      addLine('   Frame Type:', quoteData.frameSubType);
    }
    addLine('   Dimensions (W x H x T):', `${quoteData.dimensions.width}W x ${quoteData.dimensions.height}H x ${quoteData.dimensions.thickness}T (${quoteData.dimensions.unit})`);
    if (quoteData.category === 'frames') {
      addLine('   Louver Type:', quoteData.louverType);
    }
    addLine('   Wood Type:', quoteData.selectedWood);
    addLine('   Design:', quoteData.productName);
    addLine('   Special Notes:', quoteData.extraNotes || 'None');

    if (quoteData.uploadedPhoto && quoteData.uploadedPhoto.startsWith('data:image/')) {
      y += 4;
      doc.setFont(undefined, 'bold');
      doc.text('Uploaded Design Sample Photo:', 15, y);
      y += 5;
      try {
        const imgType = quoteData.uploadedPhoto.includes('image/png') ? 'PNG' : 'JPEG';
        doc.addImage(quoteData.uploadedPhoto, imgType, 15, y, 80, 60);
      } catch (err) {
        console.warn('Could not embed image in PDF:', err);
      }
    }

    const safeName = (quoteData.customerName || 'Client').replace(/[^a-zA-Z0-9_-]/g, '_');
    const fileName = `Quotation-Request-${safeName}.pdf`;
    doc.save(fileName);
    return fileName;
  };

  const handleSendWhatsAppPdf = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !address.trim() || !phone.trim()) {
      alert('Please enter your Name, Address, and Phone Number / කරුණාකර නම, ලිපිනය සහ දුරකථන අංකය ඇතුළත් කරන්න.');
      return;
    }

    const unitText = unit === 'feet' ? 'Feet (අඩි)' : 'Inches (අඟල්)';
    const designLabel = designMode === 'upload'
      ? (uploadedPhoto ? 'Uploaded Design Sample Photo (attached in PDF)' : 'Custom Sample Photo')
      : (activeWebsiteDesign?.name || 'Website Design');

    const quotePayload = {
      customerName: customerName.trim(),
      address: address.trim(),
      phone: phone.trim(),
      email: '',
      productId: designMode === 'website' ? (activeWebsiteDesign?.id || '') : '',
      productName: designLabel,
      category,
      frameSubType,
      louverType,
      dimensions: { width: Number(width), height: Number(height), thickness: Number(thickness), unit: unitText },
      selectedWood,
      extraNotes: extraNotes.trim(),
      uploadedPhoto: designMode === 'upload' ? uploadedPhoto : '',
      estimatedPrice: 0
    };

    addQuoteRequest(quotePayload);
    const pdfFileName = generatePdf(quotePayload);

    let msg = `*Quotation Request / මිල ඇස්තමේන්තු ඉල්ලීම*\n`;
    msg += `1. Name / නම: ${quotePayload.customerName}\n`;
    msg += `2. Address / ලිපිනය: ${quotePayload.address}\n`;
    msg += `3. Phone / දුරකථන අංකය: ${quotePayload.phone}\n`;
    msg += `4. Category / වර්ගය: ${categoryLabels[category]}\n`;
    if (category === 'frames') {
      msg += `   - Frame Type / රාමු වර්ගය: ${frameSubType}\n`;
    }
    msg += `   - Dimensions / මානයන්: ${width}W × ${height}H × ${thickness}T (${unitText})\n`;
    if (category === 'frames') {
      msg += `   - Louver Type / ලුවර් වර්ගය: ${louverType}\n`;
    }
    msg += `   - Wood Type / ලී වර්ගය: ${selectedWood}\n`;
    msg += `   - Design / මෝස්තරය: ${designLabel}\n`;
    msg += `   - Notes / විශේෂ අවශ්‍යතා: ${quotePayload.extraNotes || 'None'}\n`;
    if (pdfFileName) {
      msg += `\n(PDF Document "${pdfFileName}" generated & attached)`;
    }

    window.open(`https://wa.me/${WHATSAPP_TARGET_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    showToast(pdfFileName ? `PDF "${pdfFileName}" downloaded! Attach it in WhatsApp (0774246008).` : 'Opening WhatsApp (0774246008)...');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-wood-200 animate-fadeIn">
        
        {/* Header */}
        <div className="sticky top-0 bg-wood-900 text-white px-6 py-4 flex items-center justify-between border-b border-wood-800 z-10">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-amberwood font-bold">
              Quotation Request / මිල ඇස්තමේන්තු ඉල්ලීම
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold">
              Request a Quotation
            </h2>
          </div>
          <button
            onClick={closeQuoteModal}
            className="w-8 h-8 rounded-full bg-wood-800 hover:bg-wood-700 flex items-center justify-center text-wood-300 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSendWhatsAppPdf} className="p-6 space-y-5">
          {/* 1. Name, 2. Address, 3. Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold uppercase text-wood-700 block mb-1">1. Name / නම *</label>
              <input
                type="text"
                placeholder="Full Name / සම්පූර්ණ නම"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3 py-2 border border-wood-300 rounded-lg text-sm focus:border-amberwood outline-none"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-wood-700 block mb-1">3. Phone Number / දුරකථන අංකය *</label>
              <input
                type="tel"
                placeholder="077 123 4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border border-wood-300 rounded-lg text-sm focus:border-amberwood outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-wood-700 block mb-1">2. Address / ලිපිනය *</label>
            <input
              type="text"
              placeholder="Address / ලිපිනය"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 border border-wood-300 rounded-lg text-sm focus:border-amberwood outline-none"
              required
            />
          </div>

          {/* 4. Product Category */}
          <div>
            <label className="text-xs font-bold uppercase text-wood-700 block mb-1.5">4. Product Category / නිෂ්පාදන වර්ගය</label>
            <select
              value={category}
              onChange={(e) => {
                const nextCat = e.target.value;
                setCategory(nextCat);
                const first = products.find(p => p.category === nextCat) || products[0];
                if (first) setSelectedDesignId(first.id);
              }}
              className="w-full px-3 py-2.5 border border-wood-300 rounded-lg text-sm bg-white font-medium focus:border-amberwood outline-none"
            >
              <option value="doors">Door / දොර</option>
              <option value="windows">Window / ජනේලය</option>
              <option value="frames">Frame / රාමුව (උළුවහු)</option>
              <option value="beds">Bed / ඇඳ</option>
              <option value="other">Other Furniture / වෙනත් ගෘහභාණ්ඩ</option>
            </select>
          </div>

          {/* Frame Sub-Type */}
          {category === 'frames' && (
            <div>
              <label className="text-xs font-bold uppercase text-wood-700 block mb-1.5">Frame Type / රාමු වර්ගය</label>
              <div className="grid grid-cols-2 gap-2">
                {['Door Frame / දොර රාමුව', 'Window Frame / ජනේල රාමුව'].map(ft => (
                  <button
                    type="button"
                    key={ft}
                    onClick={() => setFrameSubType(ft)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold transition ${
                      frameSubType === ft ? 'border-wood-800 bg-wood-100 text-wood-900' : 'border-wood-200 text-wood-700'
                    }`}
                  >
                    {ft}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Dimensions (Feet or Inches) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase text-wood-700 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-amberwood" />
                <span>Dimensions / මානයන් (W, H, T)</span>
              </label>
              <div className="flex rounded-md bg-wood-100 p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => handleUnitChange('inches')}
                  className={`px-2.5 py-1 rounded transition ${unit === 'inches' ? 'bg-wood-800 text-white shadow-sm' : 'text-wood-600'}`}
                >
                  Inches / අඟල්
                </button>
                <button
                  type="button"
                  onClick={() => handleUnitChange('feet')}
                  className={`px-2.5 py-1 rounded transition ${unit === 'feet' ? 'bg-wood-800 text-white shadow-sm' : 'text-wood-600'}`}
                >
                  Feet / අඩි
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <span className="text-[11px] font-semibold text-wood-600 block mb-1">Width / පළල</span>
                <input type="number" step="0.05" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="w-full px-3 py-2 border border-wood-300 rounded-lg text-sm font-semibold outline-none" required />
              </div>
              <div>
                <span className="text-[11px] font-semibold text-wood-600 block mb-1">Height / උස</span>
                <input type="number" step="0.05" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full px-3 py-2 border border-wood-300 rounded-lg text-sm font-semibold outline-none" required />
              </div>
              <div>
                <span className="text-[11px] font-semibold text-wood-600 block mb-1">Thickness / ඝනකම</span>
                <input type="number" step="0.05" value={thickness} onChange={(e) => setThickness(Number(e.target.value))} className="w-full px-3 py-2 border border-wood-300 rounded-lg text-sm font-semibold outline-none" required />
              </div>
            </div>
          </div>

          {/* Frame Louver Type */}
          {category === 'frames' && (
            <div>
              <label className="text-xs font-bold uppercase text-wood-700 block mb-1.5">Louver Type / ලුවර් වර්ගය</label>
              <select
                value={louverType}
                onChange={(e) => setLouverType(e.target.value)}
                className="w-full px-3 py-2.5 border border-wood-300 rounded-lg text-sm bg-white font-medium outline-none"
              >
                <option value="No Louvers (Standard Frame) / ලුවර් රහිත (සාමාන්‍ය රාමුව)">No Louvers (Standard Frame) / ලුවර් රහිත (සාමාන්‍ය රාමුව)</option>
                <option value="Fixed Timber Louvers / ස්ථාවර ලී ලුවර්">Fixed Timber Louvers / ස්ථාවර ලී ලුවර්</option>
                <option value="Adjustable / Movable Louvers / සකස් කළ හැකි ලුවර්">Adjustable / Movable Louvers / සකස් කළ හැකි ලුවර්</option>
                <option value="Top Fanlight Louver Transom / ඉහළ ලුවර් කවුළුව සහිත">Top Fanlight Louver Transom / ඉහළ ලුවර් කවුළුව සහිත</option>
              </select>
            </div>
          )}

          {/* Wood Type */}
          <div>
            <label className="text-xs font-bold uppercase text-wood-700 block mb-1.5">Wood Type / ලී වර්ගය</label>
            <select
              value={selectedWood}
              onChange={(e) => setSelectedWood(e.target.value)}
              className="w-full px-3 py-2.5 border border-wood-300 rounded-lg text-sm bg-white font-medium outline-none"
            >
              <option value="Teak (තේක්ක)">Ceylon Teak / තේක්ක</option>
              <option value="Nadun (නැදුන්)">Ceylon Nadun / නැදුන්</option>
              <option value="Jak (කොස්)">Ceylon Jak / කොස්</option>
              <option value="Mahogany (මහෝගනී)">Mahogany / මහෝගනී</option>
              <option value="Mara (මාර)">Rain Tree Mara / මාර</option>
            </select>
          </div>

          {/* Design: Website or Upload */}
          <div className="bg-wood-50 p-4 rounded-xl border border-wood-200 space-y-3">
            <label className="text-xs font-bold uppercase text-wood-700 block">Design / මෝස්තරය</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDesignMode('website')}
                className={`py-2 px-3 rounded-lg border text-xs font-bold ${designMode === 'website' ? 'border-wood-800 bg-white text-wood-900' : 'border-wood-200 text-wood-600'}`}
              >
                Website Design / වෙබ් අඩවියේ මෝස්තරයක්
              </button>
              <button
                type="button"
                onClick={() => setDesignMode('upload')}
                className={`py-2 px-3 rounded-lg border text-xs font-bold ${designMode === 'upload' ? 'border-wood-800 bg-white text-wood-900' : 'border-wood-200 text-wood-600'}`}
              >
                Upload Sample Photo / සාම්පල ඡායාරූපයක්
              </button>
            </div>

            {designMode === 'website' ? (
              <select
                value={selectedDesignId}
                onChange={(e) => setSelectedDesignId(e.target.value)}
                className="w-full px-3 py-2 border border-wood-300 rounded-lg text-xs sm:text-sm bg-white"
              >
                {designOptions.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            ) : (
              <div className="space-y-2">
                <label className="border-2 border-dashed border-wood-300 rounded-xl p-3 flex flex-col items-center cursor-pointer bg-white">
                  <UploadCloud className="w-6 h-6 text-amberwood mb-1" />
                  <span className="text-xs font-semibold text-wood-800">Upload Sample Photo / ඡායාරූපයක් තෝරන්න</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                {uploadedPhoto && (
                  <div className="relative max-w-[200px] rounded-lg overflow-hidden border border-wood-300">
                    <img src={uploadedPhoto} alt="Sample" className="w-full h-24 object-cover" />
                    <button type="button" onClick={() => setUploadedPhoto('')} className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">×</button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Special Requirements / Notes */}
          <div>
            <label className="text-xs font-bold uppercase text-wood-700 block mb-1">Special Requirements / Notes / විශේෂ අවශ්‍යතා / සටහන්</label>
            <textarea
              rows="2"
              placeholder="Special requirements / විශේෂ අවශ්‍යතා..."
              value={extraNotes}
              onChange={(e) => setExtraNotes(e.target.value)}
              className="w-full px-3 py-2 border border-wood-300 rounded-lg text-sm outline-none"
            ></textarea>
          </div>

          {/* Send to WhatsApp PDF Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition"
            >
              <i className="fa-brands fa-whatsapp text-lg"></i>
              <span>Send to WhatsApp (PDF) — 0774246008</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
