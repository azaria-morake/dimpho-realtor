export default function Hero({ onContactOpen }) {
  return (
    <section
      id="hero"
      aria-label="Hero section"
      className="relative min-h-[580px] lg:min-h-[620px] flex items-center bg-cover bg-center overflow-hidden py-16 lg:py-24"
      style={{ backgroundImage: "url('/assets/listings/luxury-midrand.jpg')" }}
    >
      {/* Premium Solid Black Overlay to dim background and maximize legibility */}
      <div 
        className="absolute inset-0 bg-black/75 pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Left Column — Text Copy, Solid Metrics & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
            
            {/* Dark Theme Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 text-[#6ECBD0] text-xs font-bold px-4 py-2 rounded-full border border-white/20 mb-6 shadow-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5 flex-shrink-0"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Serving Pretoria &amp; Gauteng Region
            </div>

            {/* Premium Solid White & Teal Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4 text-balance">
              Find Your <span className="text-[#6ECBD0]">Next Home</span>
            </h1>

            {/* High-legibility text against dimmed overlay */}
            <p className="text-base md:text-lg text-gray-200 max-w-xl leading-relaxed mb-8 font-medium">
              Personalized real estate guidance, unmatched local knowledge, and zero-stress transactions. Your ideal Gauteng address is just a conversation away.
            </p>

            {/* Action Buttons — Solid outlines & rich colors */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
              <button
                id="hero-cta-btn"
                onClick={onContactOpen}
                className="inline-flex items-center justify-center gap-2.5 bg-[#2D7A7F] hover:bg-[#235E62] text-white font-bold px-7 py-4 rounded-xl transition-all duration-200 active:scale-[0.98] select-none text-base shadow-sm"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Schedule a Consultation
              </button>

              <a
                id="hero-scroll-listings"
                href="#listings"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 text-white font-bold px-7 py-4 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 transition-all duration-200 active:scale-[0.98] select-none text-base shadow-sm"
              >
                Browse Listings
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19 12 12 19 5 12" />
                </svg>
              </a>
            </div>

            {/* Metrics Row — Flat white outline cards matching the rest of the site */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
              {[
                { label: 'Properties Listed', value: '150+' },
                { label: 'Success Rate', value: '98%' },
                { label: 'Yrs Experience', value: '12' },
              ].map(({ label, value }) => (
                <div 
                  key={label} 
                  className="bg-white/10 rounded-2xl p-4 border border-white/15 text-center hover:border-white/30 transition-all duration-200"
                >
                  <div className="text-2xl font-extrabold text-[#6ECBD0] tracking-tight">{value}</div>
                  <div className="text-[10px] text-gray-200 font-bold uppercase tracking-wider mt-1.5 leading-tight">{label}</div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column — Solid Agent Branding Card (Pops beautifully against dark BG) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
            <div className="w-full max-w-md rounded-3xl border border-gray-300 bg-white p-6 md:p-8 shadow-xl flex flex-col items-center text-center">
              
              {/* Profile image with solid outline */}
              <div className="relative mb-5 flex-shrink-0">
                <img
                  src="/assets/dimpho-profile.jpg"
                  alt="Dimpho Morake — Professional Realtor"
                  id="hero-profile-img"
                  className="relative w-36 h-36 md:w-40 md:h-40 rounded-full object-cover object-top border-4 border-[#E8F4F5] shadow-sm"
                  loading="eager"
                  fetchpriority="high"
                />
                
                {/* Active Indicator Status Badge */}
                <div
                  className="absolute bottom-1 right-1 flex items-center gap-1.5 bg-emerald-500 rounded-full px-3 py-1 shadow text-[10px] font-bold text-white uppercase tracking-wider border-2 border-white"
                  aria-label="Currently active"
                >
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" aria-hidden="true" />
                  Active
                </div>
              </div>

              {/* Text metadata */}
              <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight leading-snug">Dimpho Morake</h2>
              <p className="text-[#2D7A7F] text-xs font-bold uppercase tracking-widest mt-1">Lead Property Guide</p>
              
              {/* Solid divider */}
              <div className="w-full border-t border-gray-300 my-5" />

              {/* Lead Quote */}
              <blockquote className="text-gray-800 text-sm italic font-semibold leading-relaxed mb-5">
                "Finding a home isn't just about matching specs. It's about matching lifestyles and crafting paths to beautiful new chapters."
              </blockquote>

              {/* Regulatory PPRA Compliance Badge */}
              <div className="w-full bg-gray-50 rounded-xl py-2.5 px-4 border border-gray-300">
                <span className="text-[10px] font-bold text-gray-700 uppercase tracking-widest">
                  Registered PPRA · Gauteng Division
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
