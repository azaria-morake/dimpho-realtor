import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { generateWhatsAppLink, formatPrice, getBadgeClasses } from '../utils/whatsapp';

const BROKER_PHONE = '27821234567'; // Replace with actual number in production

// --- Icon Components ---
const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#2D7A7F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-shrink-0" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#2D7A7F] flex-shrink-0" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.3 19.79 19.79 0 0 1 1.65 4.69 2 2 0 0 1 3.62 2.5h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.09a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#2D7A7F] flex-shrink-0" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 flex-shrink-0" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const BedIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#2D7A7F]" aria-hidden="true">
    <path d="M2 4v16" />
    <path d="M2 8h18a2 2 0 0 1 2 2v10" />
    <path d="M2 17h20" />
    <path d="M6 8v9" />
  </svg>
);

const BathIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#2D7A7F]" aria-hidden="true">
    <path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
    <line x1="10" y1="5" x2="8" y2="7" />
    <line x1="2" y1="12" x2="22" y2="12" />
  </svg>
);

const ShowerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#2D7A7F]" aria-hidden="true">
    <path d="M4 4h1a1 1 0 0 1 1 1v10a2 2 0 0 0 4 0V5a1 1 0 0 1 1-1h1" />
    <path d="M4 12h8" />
    <path d="M8 20v-4" />
    <path d="M11 20 9 18" />
    <path d="M5 20l2-2" />
  </svg>
);

const GarageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#2D7A7F]" aria-hidden="true">
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

// Chevron icon for gallery navigation
const ChevronIcon = ({ dir }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
    {dir === 'left'
      ? <polyline points="15 18 9 12 15 6" />
      : <polyline points="9 18 15 12 9 6" />}
  </svg>
);

// ─────────────────────────────────────────────
// PropertyDetailView — Full-screen two-column layout on desktop
// ─────────────────────────────────────────────
function PropertyDetailView({ property, onClose }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [property.id]);

  const whatsappUrl = generateWhatsAppLink(BROKER_PHONE, property);
  const totalImages = property.gallery.length;

  const prevImage = () => setActiveImageIndex((i) => (i - 1 + totalImages) % totalImages);
  const nextImage = () => setActiveImageIndex((i) => (i + 1) % totalImages);

  const handleTouchStart = (e) => {
    setTouchStartX(e.targetTouches[0].clientX);
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const diffX = touchStartX - touchEndX;
    const swipeThreshold = 50; // minimum drag distance in pixels to trigger a swipe
    if (diffX > swipeThreshold) {
      nextImage(); // Swipe left -> Next image
    } else if (diffX < -swipeThreshold) {
      prevImage(); // Swipe right -> Previous image
    }
    setTouchStartX(0);
    setTouchEndX(0);
  };

  return (
    /* ── Outer shell: full height, two-column on lg ── */
    <div id="property-detail-view" className="flex flex-col lg:flex-row h-full relative" role="document">

      {/* Universal Close button — desktop only, top right of screen */}
      <button
        id="modal-close-btn"
        onClick={onClose}
        aria-label="Close property detail"
        className="hidden lg:flex absolute top-6 right-6 z-30 w-11 h-11 rounded-full bg-white/95 hover:bg-white border border-gray-300 shadow-md items-center justify-center text-gray-800 hover:text-gray-950 hover:border-gray-450 transition-all duration-200 active:scale-95"
      >
        <CloseIcon />
      </button>

      {/* ════════════════════════════════
          LEFT COLUMN — Immersive Gallery
          On mobile: fixed aspect-video
          On desktop: fills full height
         ════════════════════════════════ */}
      <div className="relative lg:w-[58%] lg:flex-shrink-0 bg-black flex flex-col">

        {/* Main image container with touch swipe support */}
        <div 
          className="relative flex-1 overflow-hidden min-h-[220px] lg:min-h-0 select-none cursor-grab active:cursor-grabbing"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img
            key={activeImageIndex}
            src={property.gallery[activeImageIndex]}
            alt={`${property.title} — photo ${activeImageIndex + 1}`}
            className="absolute inset-0 w-full h-full object-cover animate-fade-in"
            loading="eager"
          />

          {/* Dark gradient bottom-fade for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" aria-hidden="true" />

          {/* Tags — top left */}
          <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
            {property.tags.map((tag) => {
              const { bg, text } = getBadgeClasses(tag);
              return (
                <span key={tag} className={`${bg} ${text} text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest shadow`}>
                  {tag}
                </span>
              );
            })}
          </div>

          {/* Prev / Next arrows — desktop only */}
          {totalImages > 1 && (
            <>
              <button
                onClick={prevImage}
                aria-label="Previous image"
                className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-sm items-center justify-center text-white transition-all duration-200 active:scale-90 border border-white/20"
              >
                <ChevronIcon dir="left" />
              </button>
              <button
                onClick={nextImage}
                aria-label="Next image"
                className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-sm items-center justify-center text-white transition-all duration-200 active:scale-90 border border-white/20"
              >
                <ChevronIcon dir="right" />
              </button>
            </>
          )}

          {/* Property title + price overlay — bottom of image (desktop) */}
          <div className="hidden lg:block absolute bottom-0 left-0 right-0 p-6">
            <p className="text-white/70 text-sm font-medium flex items-center gap-1.5 mb-1">
              <LocationIcon />
              {property.location}
            </p>
            <h2 className="text-3xl font-extrabold text-white tracking-tight leading-tight drop-shadow-sm">
              {property.title}
            </h2>
            <p className="text-2xl font-extrabold text-[#6ECBD0] mt-1 tracking-tight">
              {formatPrice(property.price)}
            </p>
          </div>

          {/* Image counter pill */}
          <div className="absolute bottom-4 right-4 lg:hidden bg-black/60 text-white text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm">
            {activeImageIndex + 1} / {totalImages}
          </div>
        </div>

        {/* Thumbnail strip */}
        <div
          className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide bg-black/80 border-t border-white/10 flex-shrink-0"
          role="tablist"
          aria-label="Property photo gallery"
        >
          {property.gallery.map((imgSrc, idx) => (
            <button
              key={idx}
              id={`thumb-${idx}`}
              role="tab"
              aria-selected={idx === activeImageIndex}
              aria-label={`View photo ${idx + 1}`}
              onClick={() => setActiveImageIndex(idx)}
              className={`flex-shrink-0 w-16 h-12 lg:w-20 lg:h-14 rounded-lg overflow-hidden border-2 transition-all duration-200 active:scale-95 ${
                idx === activeImageIndex
                  ? 'border-[#2D7A7F] shadow-lg shadow-[#2D7A7F]/30 opacity-100'
                  : 'border-transparent opacity-50 hover:opacity-80 hover:border-white/40'
              }`}
            >
              <img
                src={imgSrc}
                alt={`Photo ${idx + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </button>
          ))}

          {/* Desktop image counter in strip */}
          <div className="hidden lg:flex items-center justify-center flex-shrink-0 text-white/50 text-xs font-semibold px-3">
            {activeImageIndex + 1} / {totalImages}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════
          RIGHT COLUMN — Details Panel
          Scrollable, full height on desktop
         ════════════════════════════════ */}
      <div className="lg:flex-1 overflow-y-auto scrollbar-hide bg-white flex flex-col">

        {/* Mobile: title + close (hidden on desktop where overlay shows it) */}
        <div className="lg:hidden flex items-start justify-between p-5 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">{property.title}</h2>
            <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
              <LocationIcon />
              {property.location}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors ml-4 flex-shrink-0"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 p-6 lg:p-8 space-y-7">

          {/* Desktop: price row (title shown in image overlay) */}
          <div className="hidden lg:block">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-extrabold text-[#2D7A7F] tracking-tight">
                {formatPrice(property.price)}
              </span>
              <div className="flex gap-1.5">
                {property.tags.map((tag) => {
                  const { bg, text } = getBadgeClasses(tag);
                  return (
                    <span key={tag} className={`${bg} ${text} text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest`}>
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
            <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-2">
              <LocationIcon />
              {property.location}
            </p>
          </div>

          {/* Mobile: price */}
          <div className="lg:hidden">
            <span className="text-2xl font-extrabold text-[#2D7A7F] tracking-tight">
              {formatPrice(property.price)}
            </span>
          </div>

          {/* Specs grid */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'Beds', value: property.specs.beds, icon: <BedIcon /> },
              { label: 'Baths', value: property.specs.baths, icon: <BathIcon /> },
              { label: 'Showers', value: property.specs.showers, icon: <ShowerIcon /> },
              { label: 'Garages', value: property.specs.garages, icon: <GarageIcon /> },
            ].map(({ label, value, icon }) => (
              <div key={label} className="flex flex-col items-center justify-center text-center bg-gray-50 rounded-2xl py-4 border border-gray-300 hover:border-[#2D7A7F] hover:bg-[#E8F4F5]/45 transition-colors duration-200">
                <div className="mb-2" aria-hidden="true">{icon}</div>
                <div className="text-xl font-extrabold text-gray-900 leading-none">{value}</div>
                <div className="text-[10px] text-gray-700 font-bold uppercase tracking-wider mt-1.5">{label}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs font-bold text-gray-750 uppercase tracking-widest mb-3">About This Property</h3>
            <p className="text-sm text-gray-800 leading-relaxed lg:text-base lg:leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-xs font-bold text-gray-750 uppercase tracking-widest mb-4">Features & Highlights</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
              {property.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-sm text-gray-800 bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-300">
                  <CheckIcon />
                  <span className="font-semibold">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <hr className="border-gray-300" />

          {/* Contact card */}
          <div>
            <h3 className="text-xs font-bold text-gray-750 uppercase tracking-widest mb-4">Contact Dimpho</h3>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                id="contact-phone-link"
                href="tel:+27821234567"
                className="flex-1 flex items-center gap-3 px-4 py-3.5 rounded-xl border border-gray-300 hover:border-[#2D7A7F] hover:bg-[#E8F4F5]/50 text-sm font-semibold text-gray-800 hover:text-[#2D7A7F] transition-all duration-200 group"
              >
                <div className="w-8 h-8 rounded-full bg-[#E8F4F5] flex items-center justify-center flex-shrink-0 group-hover:bg-[#2D7A7F]/10 transition-colors">
                  <PhoneIcon />
                </div>
                <div>
                  <div className="text-[10px] text-gray-700 uppercase tracking-wider font-semibold">Call</div>
                  <div>+27 82 123 4567</div>
                </div>
              </a>
              <a
                id="contact-email-link"
                href="mailto:dimpho@dimphorealtor.co.za"
                className="flex-1 flex items-center gap-3 px-4 py-3.5 rounded-xl border border-gray-300 hover:border-[#2D7A7F] hover:bg-[#E8F4F5]/50 text-sm font-semibold text-gray-800 hover:text-[#2D7A7F] transition-all duration-200 group"
              >
                <div className="w-8 h-8 rounded-full bg-[#E8F4F5] flex items-center justify-center flex-shrink-0 group-hover:bg-[#2D7A7F]/10 transition-colors">
                  <MailIcon />
                </div>
                <div>
                  <div className="text-[10px] text-gray-700 uppercase tracking-wider font-semibold">Email</div>
                  <div className="truncate">dimpho@dimphorealtor.co.za</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Sticky WhatsApp CTA at bottom of detail panel */}
        <div className="flex-shrink-0 p-6 lg:p-8 pt-0 border-t border-gray-300 bg-white">
          <a
            id="whatsapp-cta-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 text-white font-bold text-base bg-[#2D7A7F] hover:bg-[#235E62] rounded-2xl shadow-lg hover:shadow-xl hover:shadow-[#2D7A7F]/20 transition-all ease-in-out duration-200 active:scale-[0.98] select-none"
          >
            <WhatsAppIcon />
            Inquire via WhatsApp
          </a>
          <p className="text-center text-xs text-gray-700 mt-2.5">Opens WhatsApp with your enquiry pre-filled</p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ContactFormView — Centered card on desktop
// ─────────────────────────────────────────────
function ContactFormView({ onClose }) {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hi Dimpho! My name is ${formData.name}. ${formData.message || 'I would like to schedule a free consultation.'} Please reach me at ${formData.phone || formData.email}.`;
    const url = `https://wa.me/${BROKER_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div
      id="contact-form-view"
      className="relative flex flex-col h-full overflow-y-auto scrollbar-hide"
      role="document"
    >
      {/* Close */}
      <button
        id="contact-modal-close-btn"
        onClick={onClose}
        aria-label="Close contact form"
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/80 hover:bg-white backdrop-blur-sm flex items-center justify-center shadow-md text-gray-500 hover:text-gray-800 transition-all duration-200 active:scale-90"
      >
        <CloseIcon />
      </button>

      {/* ── Desktop: side-by-side — left brand panel + right form ── */}
      <div className="flex flex-col lg:flex-row h-full">

        {/* Left branding panel (desktop only) */}
        <div 
          className="hidden lg:flex lg:w-[45%] relative flex-col justify-between p-12 text-white flex-shrink-0 bg-cover bg-center overflow-hidden"
          style={{ backgroundImage: "url('/assets/listings/luxury-midrand.jpg')" }}
        >
          {/* Rich Dark Teal Overlay for professional visual depth */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#123e40]/95 via-[#1a5457]/90 to-[#2D7A7F]/85 mix-blend-multiply pointer-events-none" />

          <div className="relative z-10">
            {/* Logo mark */}
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-10 border border-white/40 shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>

            <h2 className="text-4xl font-extrabold tracking-tight leading-tight">
              Let's find your<br />perfect home.
            </h2>
            <p className="text-white/95 mt-4 text-base leading-relaxed font-medium">
              Fill in the form and Dimpho will reach out to arrange a personalised viewing at a time that suits you.
            </p>

            {/* Stats */}
            <div className="mt-10 space-y-5">
              {[
                { value: '150+', label: 'Properties Listed' },
                { value: '12 yrs', label: 'Local Expertise' },
                { value: '98%', label: 'Closing Rate' },
              ].map(({ value, label }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="text-2xl font-extrabold text-white">{value}</div>
                  <div className="text-white/85 text-sm font-semibold tracking-wide uppercase">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom tagline */}
          <p className="relative z-10 text-white/70 text-xs font-semibold tracking-wider uppercase">
            Dimpho Realtor · PPRA Registered · Gauteng
          </p>
        </div>

        {/* Right: form */}
        <div className="flex-1 flex flex-col">
          {/* Mobile header */}
          <div className="lg:hidden bg-gradient-to-br from-[#2D7A7F] to-[#235E62] px-6 py-10 text-white text-center flex-shrink-0">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight">Schedule a Free Consultation</h2>
            <p className="text-white/90 mt-1 text-sm font-medium">Let Dimpho help you find your perfect home</p>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-hide p-6 lg:p-12 flex flex-col justify-center bg-gray-50/30">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl w-full mx-auto" noValidate>
                <div className="hidden lg:block mb-4">
                  <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Book a Consultation</h2>
                  <p className="text-gray-750 text-sm mt-1.5 font-semibold">We'll get back to you within a few hours.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="consult-name" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="consult-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Sipho Nkosi"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm font-semibold text-gray-950 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2D7A7F] focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label htmlFor="consult-phone" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="consult-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+27 82 000 0000"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm font-semibold text-gray-950 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2D7A7F] focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="consult-email" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="consult-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm font-semibold text-gray-950 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2D7A7F] focus:border-transparent transition-all duration-200"
                  />
                </div>

                <div>
                  <label htmlFor="consult-message" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    What are you looking for?
                  </label>
                  <textarea
                    id="consult-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="E.g. 3-bedroom home in Pretoria East, budget around R900k, prefer a garden..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm font-semibold text-gray-950 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2D7A7F] focus:border-transparent transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  id="consult-submit-btn"
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 text-white font-bold bg-[#2D7A7F] hover:bg-[#235E62] rounded-xl shadow-lg hover:shadow-xl hover:shadow-[#2D7A7F]/20 transition-all duration-200 active:scale-[0.98]"
                >
                  <WhatsAppIcon />
                  Send via WhatsApp
                </button>

                <p className="text-center text-xs text-gray-700 font-medium">
                  Opens WhatsApp with your enquiry pre-filled — no data is stored.
                </p>
              </form>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-10 gap-5 animate-scale-up max-w-md mx-auto">
                <div className="w-20 h-20 rounded-full bg-[#E8F4F5] flex items-center justify-center border-2 border-[#2D7A7F]">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#2D7A7F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900">WhatsApp Opened!</h3>
                <p className="text-gray-700 text-base max-w-xs leading-relaxed font-medium">
                  Your consultation request has been sent to Dimpho. She'll be in touch shortly.
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 text-sm font-bold text-[#2D7A7F] hover:text-[#235E62] hover:underline transition-colors duration-200"
                >
                  ← Return to listings
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SharedModalContainer — Portal, full-screen on all sizes
// ─────────────────────────────────────────────
export default function SharedModalContainer({ activeProperty, isGenericContactOpen, onClose }) {
  const isOpen = !!activeProperty || isGenericContactOpen;

  // Esc key listener
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      id="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={activeProperty ? `Property details: ${activeProperty.title}` : 'Schedule a consultation'}
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      {/* Backdrop — click to close */}
      <div
        id="modal-backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        aria-hidden="true"
      />

      {/* Modal panel — full screen on all viewports */}
      <div
        id="modal-panel"
        className="relative z-10 w-full h-full bg-white shadow-2xl overflow-hidden flex flex-col animate-fade-in"
        style={{ animationDuration: '0.25s' }}
      >
        {activeProperty ? (
          <PropertyDetailView property={activeProperty} onClose={onClose} />
        ) : (
          <ContactFormView onClose={onClose} />
        )}
      </div>
    </div>,
    document.body
  );
}
