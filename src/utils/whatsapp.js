/**
 * Generates the definitive WhatsApp communication URL for a target listing.
 * @param {string} phone - E.164 formatted target phone number without symbols (e.g., '27821234567')
 * @param {Object} property - Target listing object configuration
 * @returns {string} Fully qualified URI encoded hyperlink destination
 */
export const generateWhatsAppLink = (phone, property) => {
  const brokerNumber = phone.replace(/[^0-9]/g, '');

  const greeting = `Hi Dimpho, I am highly interested in the property: *${property.title}* listed for R${property.price.toLocaleString('en-ZA')}.`;
  const intentPrompt = ` Could you please provide availability details and information regarding upcoming viewing slots?`;

  const computedPayload = `${greeting}${intentPrompt}`;

  return `https://wa.me/${brokerNumber}?text=${encodeURIComponent(computedPayload)}`;
};

/**
 * Formats a price value to South African Rand display format.
 * @param {number} price - Numeric price value
 * @returns {string} Formatted price string
 */
export const formatPrice = (price) => {
  return `R ${price.toLocaleString('en-ZA')}`;
};

/**
 * Returns the badge color class pair based on tag type.
 * @param {string} tag - Tag label string
 * @returns {{ bg: string, text: string }} Tailwind class pair
 */
export const getBadgeClasses = (tag) => {
  const map = {
    'New': { bg: 'bg-[#2D7A7F]', text: 'text-white' },
    'Open House': { bg: 'bg-amber-500', text: 'text-white' },
    'Featured': { bg: 'bg-indigo-600', text: 'text-white' },
    'Premium': { bg: 'bg-rose-600', text: 'text-white' },
  };
  return map[tag] ?? { bg: 'bg-gray-700', text: 'text-white' };
};
