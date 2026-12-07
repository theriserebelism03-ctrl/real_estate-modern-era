import { useState } from 'react';
import { Columns2, LayoutGrid, Map as MapIcon, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { FilterState, Property, PropertyType } from '../types/property';
import { InteractiveMap } from './InteractiveMap';
import { PropertyCard } from './PropertyCard';

interface ListingsPageProps {
  properties: Property[];
  filters: FilterState;
  savedIds: string[];
  onFilterChange: (next: FilterState) => void;
  onResetFilters: () => void;
  onToggleSave: (id: string) => void;
  onSelectProperty: (property: Property) => void;
}

const PROPERTY_TYPES: ('All' | PropertyType)[] = [
  'All',
  'Single Family',
  'Loft / Condo',
  'Modern Villa',
  'Bungalow',
  'Land / Plot',
];

export function ListingsPage({
  properties,
  filters,
  savedIds,
  onFilterChange,
  onResetFilters,
  onToggleSave,
  onSelectProperty,
}: ListingsPageProps) {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [selectedMapId, setSelectedMapId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'split' | 'grid' | 'map'>('split');

  const filtered = properties
    .filter((p) => p.status !== 'Draft')
    .filter((p) => (filters.intent === 'all' ? true : p.intent === filters.intent))
    .filter((p) => {
      if (!filters.query.trim()) return true;
      const q = filters.query.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.neighborhood.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
      );
    })
    .filter((p) => (filters.type === 'All' ? true : p.type === filters.type))
    .filter((p) => p.beds >= filters.minBeds)
    .filter((p) => (filters.maxPrice > 0 ? p.price <= filters.maxPrice : true))
    .filter((p) => (filters.verifiedOnly ? p.deedVerified : true))
    .filter((p) => (filters.virtualTourOnly ? p.virtualTourReady : true))
    .sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'sqft-desc') return b.sqft - a.sqft;
      return 0;
    });

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      {/* Page Title & Responsive View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-medium text-[#0B2545] tracking-tight">
            Plotify Real Estates Marketplace
          </h1>
          <p className="text-sm text-slate-600 mt-1 tabular-nums">
            Showing {filtered.length} deed-verified {filtered.length === 1 ? 'listing' : 'listings'} across Austin
          </p>
        </div>

        {/* Universal View Mode Toggle (Split / Grid / Map View) */}
        <div
          role="group"
          aria-label="Listings display mode"
          className="inline-flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start shrink-0"
        >
          <button
            type="button"
            onClick={() => setViewMode('split')}
            aria-pressed={viewMode === 'split'}
            className={`hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'split'
                ? 'bg-white text-[#0B2545] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Split View</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'grid' || viewMode === 'split'
                ? viewMode === 'grid'
                  ? 'bg-white text-[#0B2545] shadow-xs'
                  : 'bg-white text-[#0B2545] shadow-xs lg:bg-transparent lg:text-slate-600 lg:shadow-none lg:hover:text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid View ({filtered.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('map')}
            aria-pressed={viewMode === 'map'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'map'
                ? 'bg-[#0B2545] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Map View</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Intent Segmented Buttons */}
          <div className="md:col-span-3 inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-full">
            {(['all', 'buy', 'rent'] as const).map((intent) => (
              <button
                key={intent}
                type="button"
                onClick={() =>
                  onFilterChange({
                    ...filters,
                    intent,
                    maxPrice: intent === 'rent' ? 10000 : 5000000,
                  })
                }
                className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  filters.intent === intent
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {intent === 'all' ? 'All' : intent === 'buy' ? 'Buy' : 'Rent'}
              </button>
            ))}
          </div>

          {/* Search Query */}
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filters.query}
              onChange={(e) => onFilterChange({ ...filters, query: e.target.value })}
              placeholder="Search neighborhood, address, or style..."
              aria-label="Filter by neighborhood, address, or style"
              className="w-full pl-9 pr-3 py-2 min-h-[40px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F5A46] focus:bg-white"
            />
          </div>

          {/* Property Type */}
          <div className="md:col-span-2">
            <select
              aria-label="Property type"
              value={filters.type}
              onChange={(e) =>
                onFilterChange({ ...filters, type: e.target.value as 'All' | PropertyType })
              }
              className="w-full px-3 py-2 min-h-[40px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F5A46] cursor-pointer"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Types' : t}
                </option>
              ))}
            </select>
          </div>

          {/* Min Beds */}
          <div className="md:col-span-1">
            <select
              aria-label="Minimum bedrooms"
              value={filters.minBeds}
              onChange={(e) => onFilterChange({ ...filters, minBeds: Number(e.target.value) })}
              className="w-full px-2.5 py-2 min-h-[40px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F5A46] cursor-pointer tabular-nums"
            >
              <option value={0}>Beds</option>
              <option value={2}>2+ bd</option>
              <option value={3}>3+ bd</option>
              <option value={4}>4+ bd</option>
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-2">
            <select
              aria-label="Sort listings"
              value={filters.sortBy}
              onChange={(e) =>
                onFilterChange({
                  ...filters,
                  sortBy: e.target.value as FilterState['sortBy'],
                })
              }
              className="w-full px-3 py-2 min-h-[40px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F5A46] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="sqft-desc">Largest Sq Ft</option>
            </select>
          </div>
        </div>

        {/* Secondary Toggles & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters:</span>
            </span>

            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filters.verifiedOnly}
                onChange={(e) => onFilterChange({ ...filters, verifiedOnly: e.target.checked })}
                className="w-4 h-4 accent-[#0B2545] rounded cursor-pointer"
              />
              <span>Deed Verified Only</span>
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filters.virtualTourOnly}
                onChange={(e) => onFilterChange({ ...filters, virtualTourOnly: e.target.checked })}
                className="w-4 h-4 accent-[#0B2545] rounded cursor-pointer"
              />
              <span>360° Tour Ready</span>
            </label>

            <div className="inline-flex items-center gap-2">
              <label htmlFor="filter-max-budget">Max Budget:</label>
              <select
                id="filter-max-budget"
                value={filters.maxPrice}
                onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
                className="px-2 py-1 bg-slate-50 border border-slate-200 rounded text-slate-800 tabular-nums cursor-pointer"
              >
                <option value={5000000}>Any</option>
                <option value={1000000}>$1.0M</option>
                <option value={1500000}>$1.5M</option>
                <option value={2500000}>$2.5M</option>
                <option value={6000}>$6,000/mo (Rent)</option>
                <option value={5000}>$5,000/mo (Rent)</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0B2545] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      </div>

      {/* Results View: Full Map View, Full Grid View, or Desktop Split View */}
      {viewMode === 'map' ? (
        <InteractiveMap
          properties={filtered}
          highlightedId={highlightedId}
          selectedId={selectedMapId}
          fullWidth={true}
          onHighlight={setHighlightedId}
          onSelectMarker={(prop) => setSelectedMapId(prop ? prop.id : null)}
          onOpenDetail={onSelectProperty}
          onResetFilters={onResetFilters}
        />
      ) : viewMode === 'grid' ? (
        filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
            <p className="text-lg font-semibold text-slate-900">
              No verified properties match those exact filters
            </p>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Try broadening your neighborhood keyword, lowering minimum bedrooms, or clearing the budget cap.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B2545] text-white text-sm font-semibold rounded-lg hover:bg-[#143A66] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                isSaved={savedIds.includes(property.id)}
                isHighlighted={highlightedId === property.id || selectedMapId === property.id}
                onToggleSave={onToggleSave}
                onSelect={onSelectProperty}
                onHover={setHighlightedId}
              />
            ))}
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Scrollable Listing Grid */}
          <div className="lg:col-span-7">
            {filtered.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
                <p className="text-lg font-semibold text-slate-900">
                  No verified properties match those exact filters
                </p>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Try broadening your neighborhood keyword, lowering minimum bedrooms, or clearing the budget cap.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B2545] text-white text-sm font-semibold rounded-lg hover:bg-[#143A66] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {filtered.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    isSaved={savedIds.includes(property.id)}
                    isHighlighted={highlightedId === property.id || selectedMapId === property.id}
                    onToggleSave={onToggleSave}
                    onSelect={onSelectProperty}
                    onHover={setHighlightedId}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Sticky Map Canvas (Desktop Split) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-20">
            <InteractiveMap
              properties={filtered}
              highlightedId={highlightedId}
              selectedId={selectedMapId}
              onHighlight={setHighlightedId}
              onSelectMarker={(prop) => setSelectedMapId(prop ? prop.id : null)}
              onOpenDetail={onSelectProperty}
              onResetFilters={onResetFilters}
            />
          </div>
        </div>
      )}
    </div>
  );
}
