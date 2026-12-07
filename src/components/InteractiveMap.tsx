import { useState } from 'react';
import { Columns2, Minus, Plus, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { Property } from '../types/property';
import { formatPropertyPrice } from './PropertyCard';

interface InteractiveMapProps {
  properties: Property[];
  highlightedId: string | null;
  selectedId: string | null;
  fullWidth?: boolean;
  onHighlight: (id: string | null) => void;
  onSelectMarker: (property: Property | null) => void;
  onOpenDetail: (property: Property) => void;
  onResetFilters?: () => void;
}

export function InteractiveMap({
  properties,
  highlightedId,
  selectedId,
  fullWidth = false,
  onHighlight,
  onSelectMarker,
  onOpenDetail,
  onResetFilters,
}: InteractiveMapProps) {
  const [zoom, setZoom] = useState<number>(1);
  const activeProperty = properties.find((p) => p.id === (selectedId || highlightedId)) || null;

  const landCount = properties.filter((p) => p.type === 'Land / Plot').length;
  const homeCount = properties.length - landCount;

  const formatCompactPin = (p: Property) => {
    if (p.intent === 'rent') {
      return `$${(p.price / 1000).toFixed(1)}k/mo`;
    }
    if (p.price >= 1000000) {
      return `$${(p.price / 1000000).toFixed(2)}M`;
    }
    return `$${Math.round(p.price / 1000)}k`;
  };

  return (
    <div
      className={`relative w-full bg-[#EEF1EF] border border-slate-200 rounded-xl overflow-hidden select-none ${
        fullWidth ? 'h-[580px] lg:h-[680px]' : 'h-[540px] lg:h-[calc(100vh-12rem)] min-h-[480px]'
      }`}
    >
      {/* Zoom Controls */}
      <div className="absolute top-3 right-3 z-20 flex flex-col bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 shadow-xs">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.35, Number((z + 0.15).toFixed(2))))}
          aria-label="Zoom in map"
          className="w-10 h-10 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
          aria-label="Zoom out map"
          className="w-10 h-10 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom(1)}
          aria-label="Reset map zoom"
          className="w-10 h-10 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Map Scale / Filtered Marker Summary */}
      <div className="absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-xs border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 font-medium flex flex-wrap items-center gap-2">
        <span className="text-[#0B2545] font-semibold">Austin Metro</span>
        <span className="text-slate-300" aria-hidden="true">·</span>
        <span className="tabular-nums">{homeCount} {homeCount === 1 ? 'home' : 'homes'}</span>
        <span className="text-slate-300" aria-hidden="true">·</span>
        <span className="tabular-nums text-[#9A7414]">{landCount} {landCount === 1 ? 'land plot' : 'land plots'}</span>
      </div>

      {/* Scalable Vector Architectural Map */}
      <div
        className="w-full h-full transition-transform duration-200 origin-center relative"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg
          viewBox="0 0 800 640"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full object-cover"
          aria-label="Interactive Austin neighborhood property map"
        >
          {/* Base Topographic Blocks */}
          <rect width="800" height="640" fill="#ECEFEA" />
          {/* Greenbelt & Park Zones */}
          <path
            d="M 80,350 Q 170,390 260,420 T 410,480 L 360,570 L 120,490 Z"
            fill="#DCE7DF"
          />
          <path d="M 180,140 Q 250,180 280,240 L 190,260 L 120,190 Z" fill="#E1EAE3" />

          {/* Secondary Street Grid */}
          <g stroke="#DFE3DE" strokeWidth="1.2">
            <line x1="0" y1="120" x2="800" y2="120" />
            <line x1="0" y1="220" x2="800" y2="220" />
            <line x1="0" y1="320" x2="800" y2="320" />
            <line x1="0" y1="440" x2="800" y2="440" />
            <line x1="0" y1="540" x2="800" y2="540" />
            <line x1="140" y1="0" x2="140" y2="640" />
            <line x1="280" y1="0" x2="280" y2="640" />
            <line x1="420" y1="0" x2="420" y2="640" />
            <line x1="560" y1="0" x2="560" y2="640" />
            <line x1="680" y1="0" x2="680" y2="640" />
          </g>

          {/* Lady Bird Lake / Colorado River */}
          <path
            d="M -20,275 C 120,255 210,330 330,325 C 450,320 530,360 660,340 C 730,328 780,345 830,360 L 830,395 C 770,382 720,368 655,378 C 520,398 440,355 325,360 C 200,366 115,295 -20,312 Z"
            fill="#CBDCE3"
          />

          {/* Major Arterial Highways */}
          <g stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round">
            <path d="M 225,0 L 210,320 L 250,640" />
            <path d="M 445,0 L 425,355 L 400,640" />
            <path d="M 605,0 L 575,360 L 545,640" />
            <path d="M 215,380 L 430,395" />
          </g>

          {/* Subtle Neighborhood Labels */}
          <g fill="#64748B" fontSize="12" fontWeight="600" letterSpacing="0.08em">
            <text x="155" y="210">WESTLAKE</text>
            <text x="275" y="160">CLARKSVILLE</text>
            <text x="415" y="260">DOWNTOWN</text>
            <text x="275" y="425">BARTON HILLS</text>
            <text x="395" y="455">SOUTH CONGRESS</text>
            <text x="515" y="485">TRAVIS HEIGHTS</text>
          </g>
        </svg>

        {/* Interactive Property Price Pins */}
        {properties.map((property) => {
          const isActive = property.id === selectedId || property.id === highlightedId;
          const isLand = property.type === 'Land / Plot';
          return (
            <button
              key={property.id}
              type="button"
              onClick={() => onSelectMarker(property)}
              onMouseEnter={() => onHighlight(property.id)}
              onMouseLeave={() => onHighlight(null)}
              aria-label={`${property.title} - ${formatPropertyPrice(property.price, property.intent)}`}
              style={{
                left: `${property.mapX}%`,
                top: `${property.mapY}%`,
                fontFamily: 'var(--font-mono)',
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-lg text-xs font-medium tabular-nums border transition-all duration-150 cursor-pointer whitespace-nowrap shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545] ${
                isActive
                  ? 'z-30 bg-[#0B2545] text-white border-[#C59B27] scale-110 shadow-md'
                  : isLand
                  ? 'z-10 bg-[#FDF8E8] text-[#0B2545] border-[#C59B27] hover:bg-[#0B2545] hover:text-white hover:z-20'
                  : 'z-10 bg-white text-slate-900 border-slate-300 hover:border-[#0B2545] hover:z-20'
              }`}
            >
              {formatCompactPin(property)}
            </button>
          );
        })}
      </div>

      {/* Empty Filter Overlay */}
      {properties.length === 0 && (
        <div className="absolute inset-0 z-20 flex items-center justify-center p-6 bg-slate-900/15 backdrop-blur-[1px]">
          <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-sm text-center space-y-3 shadow-lg">
            <p className="text-sm font-semibold text-slate-900">No markers match current filters</p>
            <p className="text-xs text-slate-600">
              Clear or broaden your active filters to repopulate the map markers.
            </p>
            {onResetFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B2545] text-white text-xs font-semibold rounded-lg hover:bg-[#143A66] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Anchored Preview Strip for Active Marker */}
      {activeProperty && (
        <div className="absolute bottom-3 left-3 right-3 z-20 bg-white border border-slate-200 rounded-xl p-3.5 shadow-md flex items-center justify-between gap-4 max-w-2xl">
          <div className="flex items-center gap-3 min-w-0">
            {activeProperty.isParcelSurvey ? (
              <div className="w-16 h-12 rounded-lg bg-[#0B2545] text-[#E8C86B] flex items-center justify-center shrink-0">
                <Columns2 className="w-5 h-5" />
              </div>
            ) : (
              <img
                src={activeProperty.imageUrl}
                alt={activeProperty.title}
                referrerPolicy="no-referrer"
                className="w-16 h-12 rounded-lg object-cover bg-slate-100 shrink-0"
              />
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] text-[#0F5A46] font-medium">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>{activeProperty.neighborhood}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {activeProperty.type === 'Land / Plot'
                    ? `${activeProperty.parcelAcres} Acres`
                    : `${activeProperty.beds} bd · ${activeProperty.baths} ba`}
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-900 truncate">
                {activeProperty.title}
              </p>
              <p
                className="text-xs font-medium text-slate-700 tabular-nums"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {formatPropertyPrice(activeProperty.price, activeProperty.intent)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDetail(activeProperty)}
              className="px-3.5 py-2 min-h-[40px] bg-[#0B2545] hover:bg-[#143A66] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Inspect
            </button>
            {selectedId && (
              <button
                type="button"
                onClick={() => onSelectMarker(null)}
                aria-label="Dismiss selected property preview"
                className="w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

