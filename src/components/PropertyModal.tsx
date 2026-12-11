import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight, Check } from 'lucide-react';
import { PropertyShowcase } from '../data/realEstateData';
import { SafeImage } from './SafeImage';

interface PropertyModalProps {
  property: PropertyShowcase | null;
  onClose: () => void;
  onInquire: (property: PropertyShowcase) => void;
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function PropertyModal({ property, onClose, onInquire }: PropertyModalProps) {
  useEffect(() => {
    if (!property) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [property, onClose]);

  return (
    <AnimatePresence>
      {property && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F233C]/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
              <div className="min-w-0 pr-4">
                <p className="text-xs font-semibold text-[#0D5C75] truncate">
                  {property.locationLabel}
                </p>
                <h3
                  id="property-modal-title"
                  className="font-display text-xl sm:text-2xl font-medium text-[#0F233C] truncate"
                >
                  {property.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close property brief"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-500 hover:text-[#0F233C] hover:bg-slate-100 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F233C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
                  <SafeImage
                    src={property.image}
                    alt={property.title}
                    fallbackTitle={property.title}
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
                  <SafeImage
                    src={property.interiorImage}
                    alt={`${property.title} interior living room`}
                    fallbackTitle={`${property.title} Interior`}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <p className="text-xs text-slate-500">Representative Market Valuation</p>
                  <p className="text-2xl sm:text-3xl font-semibold text-[#0F233C] tabular-nums mt-1">
                    {currencyFormatter.format(property.price)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-700 tabular-nums">
                  <span>{property.beds} Beds</span>
                  <span aria-hidden="true">·</span>
                  <span>{property.baths} Baths</span>
                  <span aria-hidden="true">·</span>
                  <span>{property.sqft.toLocaleString()} Sq Ft</span>
                  <span aria-hidden="true">·</span>
                  <span>Built {property.yearBuilt}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-[#0F233C]">Architectural Overview</h4>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {property.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <h4 className="text-sm font-semibold text-[#0F233C] mb-3">Notable Features</h4>
                  <ul className="space-y-2.5">
                    {property.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <Check className="w-4 h-4 text-[#0D5C75] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 space-y-4 self-start">
                  <div>
                    <p className="text-xs text-slate-500">Property Classification</p>
                    <p className="text-sm font-medium text-[#0F233C] mt-0.5">
                      {property.propertyType} · {property.lotSize}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Corridor &amp; Commute Access</p>
                    <p className="text-sm font-medium text-[#0D5C75] mt-0.5">
                      {property.commuteNote}
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onInquire(property)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0F233C] to-[#0D5C75] hover:from-[#163357] hover:to-[#0F766E] rounded-md transition-all cursor-pointer"
                  >
                    <span>Request Private Showing</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
