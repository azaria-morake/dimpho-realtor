import { formatPrice, getBadgeClasses } from '../utils/whatsapp';

// --- Icon Components ---

const BedIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-gray-400" aria-hidden="true">
    <path d="M2 4v16" />
    <path d="M2 8h18a2 2 0 0 1 2 2v10" />
    <path d="M2 17h20" />
    <path d="M6 8v9" />
  </svg>
);

const BathIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-gray-400" aria-hidden="true">
    <path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
    <line x1="10" y1="5" x2="8" y2="7" />
    <line x1="2" y1="12" x2="22" y2="12" />
  </svg>
);

const ShowerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-gray-400" aria-hidden="true">
    <path d="M4 4h1a1 1 0 0 1 1 1v10a2 2 0 0 0 4 0V5a1 1 0 0 1 1-1h1" />
    <path d="M4 12h8" />
    <path d="M8 20v-4" />
    <path d="M11 20 9 18" />
    <path d="M5 20l2-2" />
  </svg>
);

const GarageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-gray-400" aria-hidden="true">
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

// --- PropertyCard Component ---

export default function PropertyCard({ property, onSelect }) {
  const handleClick = () => onSelect(property);
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(property);
    }
  };

  return (
    <article
      id={`card-${property.id}`}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${property.title}, priced at ${formatPrice(property.price)}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className="group cursor-pointer transition-all duration-200 rounded-2xl bg-white shadow-sm overflow-hidden border border-gray-300 hover:border-[#2D7A7F] hover:bg-gray-50/30 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D7A7F] focus-visible:ring-offset-2"
    >
      {/* Image Container */}
      <div className="aspect-video w-full relative overflow-hidden">
        <img
          src={property.mainImage}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" aria-hidden="true" />

        {/* Tags — Top Left */}
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {property.tags.map((tag) => {
            const { bg, text } = getBadgeClasses(tag);
            return (
              <span
                key={tag}
                className={`${bg} ${text} text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide uppercase shadow-sm`}
              >
                {tag}
              </span>
            );
          })}
        </div>

        {/* Price — Bottom Right Overlay */}
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm">
          <span className="text-[#2D7A7F] font-extrabold text-sm tracking-tight">
            {formatPrice(property.price)}
          </span>
        </div>
      </div>

      {/* Content Meta */}
      <div className="p-4">
        {/* Location */}
        <div className="flex items-center gap-1.5 mb-2">
          <LocationIcon />
          <span className="text-xs text-gray-700 font-semibold truncate">{property.location}</span>
        </div>

        {/* Title */}
        <h2 className="text-base font-bold text-gray-900 leading-snug mb-3 group-hover:text-[#2D7A7F] transition-colors duration-200">
          {property.title}
        </h2>

        {/* Specs Row */}
        <div className="flex items-center gap-3 pt-3 border-t border-gray-300">
          <SpecItem icon={<BedIcon />} value={property.specs.beds} label="bed" />
          <SpecItem icon={<BathIcon />} value={property.specs.baths} label="bath" />
          <SpecItem icon={<ShowerIcon />} value={property.specs.showers} label="shower" />
          <SpecItem icon={<GarageIcon />} value={property.specs.garages} label="garage" />
        </div>
      </div>
    </article>
  );
}

function SpecItem({ icon, value, label }) {
  return (
    <div
      className="flex items-center gap-1 text-xs text-gray-600 font-semibold"
      title={`${value} ${label}${value !== 1 ? 's' : ''}`}
    >
      {icon}
      <span>{value}</span>
    </div>
  );
}
