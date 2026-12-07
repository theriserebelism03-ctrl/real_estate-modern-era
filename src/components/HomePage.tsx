import { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Search, ShieldCheck } from 'lucide-react';
import { HERO_FEATURED_IMAGE } from '../data/properties';
import { ListingIntent, Property } from '../types/property';
import { PropertyCard } from './PropertyCard';

interface HomePageProps {
  properties: Property[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onSearchSubmit: (params: { intent: 'all' | ListingIntent; query: string; maxPrice: number }) => void;
  onNavigateListings: () => void;
  onOpenBlueprint: () => void;
}

export function HomePage({
  properties,
  savedIds,
  onToggleSave,
  onSelectProperty,
  onSearchSubmit,
  onNavigateListings,
  onOpenBlueprint,
}: HomePageProps) {
  const [searchIntent, setSearchIntent] = useState<'all' | ListingIntent>('buy');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(3000000);
  const [featuredTab, setFeaturedTab] = useState<'all' | 'buy' | 'rent' | 'land'>('all');

  const heroProperty = properties[0];

  const featuredList = properties
    .filter((p) => p.status === 'Active')
    .filter((p) => {
      if (featuredTab === 'all') return true;
      if (featuredTab === 'land') return p.type === 'Land / Plot';
      return p.intent === featuredTab;
    })
    .slice(0, 6);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit({
      intent: searchIntent,
      query: searchQuery,
      maxPrice: searchIntent === 'rent' && maxPrice > 25000 ? 10000 : maxPrice,
    });
  };

  const handleIntentChange = (next: ListingIntent) => {
    setSearchIntent(next);
    setMaxPrice(next === 'rent' ? 7500 : 2500000);
  };

  return (
    <div>
      {/* 1. Hero Section: Balanced 2-Column Architectural Split */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Proposition + Search Module */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#9A7414]">
                Plotify Real Estates · Your Land. Your Future.
              </p>

              <h1
                className="text-[#0B2545] font-medium tracking-tight leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
              >
                Verified land plots and architectural homes, direct.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Every residential parcel and home on Plotify Real Estates clears county deed verification, survey &amp; structural checks, and direct host tour scheduling—without broker lead-reselling.
              </p>
            </div>

            {/* Integrated Search Bar */}
            <form
              onSubmit={handleQuickSearch}
              className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Search intent">
                  <button
                    type="button"
                    onClick={() => handleIntentChange('buy')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      searchIntent === 'buy'
                        ? 'bg-white text-[#0B2545] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Buy Land &amp; Homes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleIntentChange('rent')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      searchIntent === 'rent'
                        ? 'bg-white text-[#0B2545] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Rent Direct
                  </button>
                </div>

                <span className="hidden sm:inline text-xs text-slate-500 tabular-nums">
                  {properties.filter((p) => p.status === 'Active').length} active verified listings
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6 relative">
                  <label htmlFor="hero-location" className="sr-only">
                    Neighborhood, street, or parcel
                  </label>
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="hero-location"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Neighborhood or parcel (e.g. Westlake)..."
                    className="w-full pl-10 pr-3 py-2.5 min-h-[44px] text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2545] focus:bg-white transition-colors"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor="hero-max-price" className="sr-only">
                    Maximum Budget
                  </label>
                  <select
                    id="hero-max-price"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full px-3 py-2.5 min-h-[44px] text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2545] focus:bg-white cursor-pointer tabular-nums"
                  >
                    {searchIntent === 'buy' ? (
                      <>
                        <option value={800000}>Up to $800k</option>
                        <option value={1500000}>Up to $1.5M</option>
                        <option value={2500000}>Up to $2.5M</option>
                        <option value={5000000}>Any Price</option>
                      </>
                    ) : (
                      <>
                        <option value={3500}>Up to $3,500/mo</option>
                        <option value={5000}>Up to $5,000/mo</option>
                        <option value={7500}>Up to $7,500/mo</option>
                        <option value={15000}>Any Rent</option>
                      </>
                    )}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#143A66] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Search className="w-4 h-4" />
                    <span>Search</span>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Right Architectural Image Frame */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] lg:min-h-[460px] rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
              <img
                src={HERO_FEATURED_IMAGE}
                alt="Featured modern limestone and glass home in Westlake, Austin"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/25 to-transparent" />
              {heroProperty && (
                <button
                  type="button"
                  onClick={() => onSelectProperty(heroProperty)}
                  className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-left flex items-end justify-between gap-4 cursor-pointer group focus-visible:outline-2 focus-visible:outline-white"
                >
                  <div>
                    <p className="text-xs text-[#E8C86B] font-medium mb-1">
                      Featured Plotify Listing · {heroProperty.neighborhood}, {heroProperty.city}
                    </p>
                    <p className="text-lg sm:text-xl font-semibold text-white group-hover:underline">
                      {heroProperty.title}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p
                      className="text-lg font-medium text-white tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      $1,840,000
                    </p>
                    <p className="text-xs text-slate-200">View floorplan &amp; deed</p>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Hero Split */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="p-5">
            <p
              className="text-2xl font-medium text-[#0B2545] tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              100%
            </p>
            <p className="text-xs text-slate-600 mt-1">County deed, parcel survey &amp; owner ID verified</p>
          </div>
          <div className="p-5">
            <p
              className="text-2xl font-medium text-[#0B2545] tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              &lt; 4 hrs
            </p>
            <p className="text-xs text-slate-600 mt-1">Median tour confirmation from verified hosts</p>
          </div>
          <div className="p-5">
            <p
              className="text-2xl font-medium text-[#0B2545] tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              $0
            </p>
            <p className="text-xs text-slate-600 mt-1">Buyer search fees or surprise rental application markups</p>
          </div>
          <div className="p-5">
            <p
              className="text-2xl font-medium text-[#0B2545] tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              1.0%
            </p>
            <p className="text-xs text-slate-600 mt-1">Flat verified seller fee option vs. traditional 6% split</p>
          </div>
        </div>
      </section>

      {/* 2. Featured Verified Collection */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#0B2545] tracking-tight">
              Curated Land Plots &amp; Residences
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Every property below includes pre-screened title records, parcel surveys or floorplans, and direct tour access.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              {([
                { id: 'all', label: 'All' },
                { id: 'buy', label: 'For Sale' },
                { id: 'rent', label: 'For Rent' },
                { id: 'land', label: 'Land Plots' },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFeaturedTab(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    featuredTab === tab.id
                      ? 'bg-white text-[#0B2545] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onNavigateListings}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#143A66] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Map &amp; Filters</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {featuredList.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isSaved={savedIds.includes(property.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelectProperty}
            />
          ))}
        </div>
      </section>

      {/* 3. Trust Architecture & Adjacent Client Proof */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-200/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#0B2545] tracking-tight">
                How Plotify verification protects your land and home purchase.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                Traditional portals monetize duplicate agent leads. Plotify Real Estates verifies parcel deeds and owner identity first, connecting buyers directly to decision-makers.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              <div className="py-5 flex gap-4">
                <span
                  className="text-sm font-medium text-[#9A7414] tabular-nums shrink-0 pt-0.5"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  01
                </span>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    County Deed &amp; Boundary Survey Matching
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    Every land parcel, landlord, or home seller clears Travis County ownership verification and ALTA survey checks before going live.
                  </p>
                </div>
              </div>

              <div className="py-5 flex gap-4">
                <span
                  className="text-sm font-medium text-[#9A7414] tabular-nums shrink-0 pt-0.5"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  02
                </span>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Pre-Tour Disclosure &amp; Zoning Specs
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    Inspect floorplan dimensions, buildable lot setbacks, annual property taxes, HOA dues, and structural reports upfront.
                  </p>
                </div>
              </div>

              <div className="py-5 flex gap-4">
                <span
                  className="text-sm font-medium text-[#9A7414] tabular-nums shrink-0 pt-0.5"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  03
                </span>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Transparent Closing &amp; Escrow Protection
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    Direct digital lease execution for renters and transparent 1% listing fee options with partner title escrow for buyers and land investors.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Adjacent Attributable Proof & Testimonials */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#0F5A46]">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Buyer Outcome · Barton Hills</span>
              </div>
              <blockquote className="text-base text-slate-800 leading-relaxed">
                &ldquo;We toured three homes on Saturday morning after reviewing the pre-attached roof and foundation audits on Friday night. Closed on Kinney Creek in 19 days with zero surprise closing junk fees.&rdquo;
              </blockquote>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-900">Hannah &amp; Devon Brooks · First-Time Buyers</span>
                <span className="tabular-nums">Saved $14,200 in fees</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#0F5A46]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified Land &amp; Rental Seller · Austin</span>
              </div>
              <blockquote className="text-base text-slate-800 leading-relaxed">
                &ldquo;Listing our infill parcel and downtown loft took twelve minutes. Plotify matched us with four pre-qualified buyers and renters in 36 hours without a single spam broker call.&rdquo;
              </blockquote>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-900">Nadia Patel · Independent Owner (4 Properties)</span>
                <span className="tabular-nums">Closed in 36 hrs</span>
              </div>
            </div>

            <div className="bg-[#0B2545] text-white rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#C59B27]/40">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/aistudio/image_8c98f233.png"
                  alt="Plotify Real Estates crest"
                  className="w-12 h-12 rounded-full object-cover border border-[#C59B27] shrink-0"
                />
                <div>
                  <h3 className="text-lg font-semibold">Plotify Startup &amp; UX Blueprint</h3>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Inspect the 90-day GTM plan, site map, and live brand tokens.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenBlueprint}
                className="px-4 py-2.5 min-h-[44px] bg-white text-[#0B2545] font-semibold text-sm rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Blueprint
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
