import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProducts } from '../context/ProductContext';
import { businessInfo } from '../data/woodData';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const { t } = useLanguage();
  const { showToast } = useProducts();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Please complete all required fields.');
      return;
    }

    setSubmitted(true);
    showToast('Thank you! Your message has been sent.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fadeIn">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-amberwood">
          We Welcome Inquiries & Workshop Visits
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-wood-950">
          {t.contact.title}
        </h1>
        <p className="text-sm sm:text-base text-wood-600">
          {t.contact.subtitle} We offer on-site measurement consultations for doors, window suites, and full home woodwork projects.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-wood-200 shadow-sm">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-wood-900">
                Message Received!
              </h3>
              <p className="text-xs sm:text-sm text-wood-600 max-w-sm mx-auto leading-relaxed">
                Thank you, <strong>{name}</strong>. Our customer relations manager will reach out via phone or email within a few hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-xl bg-wood-800 text-white text-xs font-semibold hover:bg-wood-900 transition"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-serif text-2xl font-bold text-wood-900">
                Send Us An Inquiry
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                    {t.contact.formName} *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm focus:border-amberwood outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                    {t.contact.formEmail} *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm focus:border-amberwood outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                  {t.contact.formPhone}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+94 77 123 4567"
                  className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm focus:border-amberwood outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-wood-700 block mb-1.5">
                  {t.contact.formMessage} *
                </label>
                <textarea
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about the wood doors, frames, windows, or furniture you need for your space..."
                  className="w-full px-3.5 py-2.5 border border-wood-300 rounded-xl text-sm focus:border-amberwood outline-none leading-relaxed"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-wood-800 hover:bg-wood-900 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow transition"
              >
                <Send className="w-4 h-4 text-amberwood" />
                <span>{t.contact.sendBtn}</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Contact Cards & Google Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-wood-900 text-wood-100 rounded-3xl p-6 sm:p-8 space-y-6 border border-wood-800 shadow-md">
            <h3 className="font-serif text-2xl font-bold text-white">
              Workshop Contact Info
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amberwood shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Main Workshop & Timber Yard:</span>
                  <span className="text-wood-300">{businessInfo.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amberwood shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Direct Phone Lines:</span>
                  <a href={`tel:${businessInfo.phone}`} className="text-wood-300 hover:text-amberwood">
                    {businessInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amberwood shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Estimates & CAD Drawings:</span>
                  <a href={`mailto:${businessInfo.email}`} className="text-wood-300 hover:text-amberwood">
                    {businessInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amberwood shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">{t.contact.hours}:</span>
                  <span className="text-wood-300 whitespace-pre-line">{t.contact.hoursDetails}</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${businessInfo.whatsapp}?text=Hello%20Heritage%20Woodcraft`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow"
              >
                <i className="fa-brands fa-whatsapp text-base"></i>
                <span>Direct WhatsApp Chat</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-3xl overflow-hidden border border-wood-200 shadow-md h-64 bg-wood-200 relative">
            <iframe
              title="Workshop Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63385.500257367375!2d79.87034988017578!3d6.776666800000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae245a4a5843467%3A0xb3ab20efaa5ecbc5!2sMoratuwa%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

      </div>

    </div>
  );
}
