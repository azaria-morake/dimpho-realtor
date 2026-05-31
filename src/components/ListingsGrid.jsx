import PropertyCard from './PropertyCard';

export default function ListingsGrid({ listings, onSelectProperty }) {
  return (
    <section
      id="listings"
      aria-label="Property listings"
      className="bg-gray-50 py-12 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900 tracking-tight">
              Featured Listings
            </h2>
            <p className="text-gray-500 mt-1 text-sm">
              {listings.length} properties available across Gauteng &amp; beyond
            </p>
          </div>

          {/* Count badge */}
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2D7A7F] bg-[#E8F4F5] px-3 py-1.5 rounded-full self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-[#2D7A7F]" aria-hidden="true" />
            All Properties — Phase 1
          </div>
        </div>

        {/* Grid */}
        <div
          role="list"
          aria-label="Property listing cards"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {listings.map((property) => (
            <div key={property.id} role="listitem">
              <PropertyCard
                property={property}
                onSelect={onSelectProperty}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
