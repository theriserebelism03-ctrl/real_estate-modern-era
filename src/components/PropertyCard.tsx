import { useState } from 'react';
import { Bookmark, Building2, ShieldCheck } from 'lucide-react';
import { Property } from '../types/property';

interface PropertyCardProps {
  property: Property;
  isSaved: boolean;
  isHighlighted?: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (property: Property) => void;
  onHover?: (id: string | null) => void;
}

export function formatPropertyPrice(price: number, intent: Property['intent']) {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
  return intent === 'rent' ? `${formatted}/mo` : formatted;
}

export function PropertyCard({
  property,
  isSaved,
  isHighlighted = false,
  onToggleSave,
  onSelect,
  onHover,
}: PropertyCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      onMouseEnter={() => onHover?.(property.id)}
      onMouseLeave={() => onHover?.(null)}
      className={`group bg-white rounded-xl border transition-all duration-150 overflow-hidden flex flex-col ${
        isHighlighted
          ? 'border-[#0B2545] ring-2 ring-[#0B2545]/15 -translate-y-0.5'
          : 'border-slate-200/90 hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md'
      }`}
    >
      {/* Image or Topographic Land Survey Canvas (4:3 uniform aspect ratio) */}
      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
        {property.isParcelSurvey ? (
          <button
            type="button"
            onClick={() => onSelect(property)}
            className="w-full h-full bg-[#0B2545] text-left p-5 flex flex-col justify-between cursor-pointer relative overflow-hidden"
          >
            <svg
              viewBox="0 0 320 240"
              className="absolute inset-0 w-full h-full opacity-35"
              aria-hidden="true"
            >
              <g stroke="#C59B27" strokeWidth="0.8" fill="none">
                <path d="M -20,60 Q 90,20 180,85 T 340,70" />
                <path d="M -20,105 Q 100,65 190,130 T 340,115" />
                <path d="M -20,150 Q 110,110 200,175 T 340,160" />
                <path d="M -20,195 Q 120,155 210,215 T 340,205" />
              </g>
              <rect
                x="56"
                y="42"
                width="208"
                height="156"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
            </svg>
            <div className="relative z-10 flex items-center justify-between text-[11px] text-[#E8C86B] font-mono">
              <span>PARCEL BOUNDARY SURVEY</span>
              <span>{property.parcelAcres} ACRES</span>
            </div>
            <div className="relative z-10">
              <p className="text-xs text-slate-300">Zoned Residential · Utilities Ready</p>
              <p className="text-base font-semibold text-white mt-0.5">{property.neighborhood}</p>
            </div>
          </button>
        ) : !imgError ? (
          <img
            src={property.imageUrl}
            alt={`${property.title} in ${property.neighborhood}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            onClick={() => onSelect(property)}
            className="w-full h-full object-cover cursor-pointer transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <button
            type="button"
            onClick={() => onSelect(property)}
            className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500 p-6 text-center cursor-pointer"
          >
            <Building2 className="w-8 h-8 text-slate-400" />
            <span className="text-sm font-medium text-slate-700">{property.title}</span>
          </button>
        )}

        {/* Save toggle button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(property.id);
          }}
          aria-label={isSaved ? `Remove ${property.title} from saved homes` : `Save ${property.title}`}
          aria-pressed={isSaved}
          className={`absolute top-3 right-3 w-10 h-10 rounded-lg flex items-center justify-center border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545] ${
            isSaved
              ? 'bg-[#0B2545] border-[#0B2545] text-white'
              : 'bg-white/95 border-slate-200/80 text-slate-700 hover:bg-white'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Clean Unboxed Metadata Row */}
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
            <div className="flex items-center gap-1.5 truncate">
              <span className="font-semibold text-slate-700">
                {property.intent === 'buy' ? 'For Sale' : 'For Rent'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{property.neighborhood}</span>
              <span aria-hidden="true">·</span>
              <span>{property.type}</span>
            </div>
            {property.deedVerified && (
              <span className="inline-flex items-center gap-1 text-[#0F5A46] font-medium shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Verified</span>
              </span>
            )}
          </div>

          {/* Title & Address */}
          <button
            type="button"
            onClick={() => onSelect(property)}
            className="text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545]"
          >
            <h3 className="text-base font-semibold text-slate-900 leading-snug group-hover:text-[#0B2545] transition-colors line-clamp-1">
              {property.title}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 truncate">
              {property.address}, {property.city}
            </p>
          </button>
        </div>

        {/* Bottom Price + Specs Baseline */}
        <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between gap-3">
          <span
            className="text-lg font-medium text-slate-900 tabular-nums"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {formatPropertyPrice(property.price, property.intent)}
          </span>
          {property.type === 'Land / Plot' ? (
            <div className="text-xs text-slate-600 tabular-nums whitespace-nowrap shrink-0">
              <span>{property.parcelAcres || (property.lotSqFt / 43560).toFixed(2)} Acres</span>
              <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
              <span>{property.sqft.toLocaleString()} sq ft</span>
            </div>
          ) : (
            <div className="text-xs text-slate-600 tabular-nums whitespace-nowrap shrink-0">
              <span>{property.beds} bd</span>
              <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
              <span>{property.baths} ba</span>
              <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
              <span>{property.sqft.toLocaleString()} sq ft</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
