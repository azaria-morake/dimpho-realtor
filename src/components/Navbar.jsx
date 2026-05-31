export default function Navbar({ onContactOpen }) {
  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm"
    >
      <div className="flex justify-between items-center px-6 md:px-10 py-4 max-w-7xl mx-auto">
        {/* Brand Identity */}
        <a
          href="#"
          id="brand-logo"
          onClick={(e) => e.preventDefault()}
          className="flex items-center gap-3 group"
          aria-label="Dimpho Realtor - Home"
        >
          {/* Icon SVG */}
          <div className="w-10 h-10 rounded-xl bg-[#2D7A7F] flex items-center justify-center shadow-sm group-hover:bg-[#235E62] transition-colors duration-200 flex-shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
              aria-hidden="true"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>

          {/* Brand Text Stack */}
          <div className="flex flex-col">
            <span className="text-xl font-bold text-gray-900 leading-tight tracking-tight">
              Dimpho
            </span>
            <span className="text-xs text-gray-500 leading-none font-medium">
              Your Personal Property Guide
            </span>
          </div>
        </a>

        {/* Right-side CTA (desktop only) */}
        <button
          id="nav-cta-btn"
          onClick={onContactOpen}
          className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#2D7A7F] hover:text-[#235E62] border border-[#2D7A7F] hover:border-[#235E62] px-4 py-2 rounded-lg transition-all duration-200 hover:bg-[#E8F4F5] active:scale-95"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.3 19.79 19.79 0 0 1 1.65 4.69 2 2 0 0 1 3.62 2.5h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.09a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Free Consultation
        </button>
      </div>
    </nav>
  );
}
