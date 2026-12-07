import { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { ListingIntent, Property, PropertyType } from '../types/property';

interface ListPropertyModalProps {
  onClose: () => void;
  onCreateProperty: (property: Property) => void;
}

const NEIGHBORHOOD_COORDS: Record<string, { x: number; y: number }> = {
  Westlake: { x: 22, y: 34 },
  Clarksville: { x: 35, y: 26 },
  Downtown: { x: 56, y: 40 },
  'Barton Hills': { x: 38, y: 68 },
  'South Congress': { x: 51, y: 66 },
  'Travis Heights': { x: 68, y: 70 },
};

const PHOTO_BY_TYPE: Record<PropertyType, string> = {
  'Modern Villa': '/src/assets/images/prop_hillcountry_modern_1796586739694.jpg',
  'Single Family': '/src/assets/images/prop_limestone_villa_1796586739759.jpg',
  'Loft / Condo': '/src/assets/images/prop_downtown_loft_1796586739563.jpg',
  Bungalow: '/src/assets/images/prop_bungalow_craftsman_1796586740086.jpg',
  'Land / Plot': '/src/assets/images/prop_limestone_villa_1796586739759.jpg',
};

export function ListPropertyModal({ onClose, onCreateProperty }: ListPropertyModalProps) {
  const [title, setTitle] = useState('');
  const [address, setAddress] = useState('');
  const [neighborhood, setNeighborhood] = useState('Barton Hills');
  const [intent, setIntent] = useState<ListingIntent>('buy');
  const [type, setType] = useState<PropertyType>('Single Family');
  const [price, setPrice] = useState('985000');
  const [beds, setBeds] = useState('3');
  const [baths, setBaths] = useState('2.5');
  const [sqft, setSqft] = useState('2240');
  const [deedConfirmed, setDeedConfirmed] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(price);
    const numericBeds = Number(beds);
    const numericBaths = Number(baths);
    const numericSqft = Number(sqft);

    if (!title.trim() || !address.trim() || numericPrice <= 0 || numericSqft <= 0) {
      setError('Please complete property title, street address, valid price, and square footage.');
      return;
    }
    if (!deedConfirmed) {
      setError('Deed or owner authorization confirmation is required to publish on Plotify Real Estates.');
      return;
    }

    const coords = NEIGHBORHOOD_COORDS[neighborhood] || { x: 48, y: 50 };
    const newProperty: Property = {
      id: `plt-${Date.now().toString().slice(-4)}`,
      title: title.trim(),
      address: address.trim(),
      neighborhood,
      city: 'Austin, TX',
      intent,
      type,
      price: numericPrice,
      beds: type === 'Land / Plot' ? 0 : numericBeds || 3,
      baths: type === 'Land / Plot' ? 0 : numericBaths || 2,
      sqft: numericSqft,
      parcelAcres: type === 'Land / Plot' ? Number((numericSqft / 43560).toFixed(2)) : undefined,
      isParcelSurvey: type === 'Land / Plot',
      yearBuilt: 2026,
      lotSqFt: type === 'Loft / Condo' ? 0 : numericSqft,
      hoaMonthly: type === 'Loft / Condo' ? 320 : 0,
      taxAnnual: intent === 'buy' ? Math.round(numericPrice * 0.016) : 0,
      imageUrl: PHOTO_BY_TYPE[type === 'Land / Plot' ? 'Single Family' : type],
      deedVerified: true,
      verifiedDate: 'Verified Dec 2026',
      inspectionGrade: 'Pre-Listing Verification Active',
      virtualTourReady: true,
      walkScore: 78,
      transitScore: 58,
      schoolRating: '8/10 Austin ISD',
      description:
        'Newly published verified listing on Plotify Real Estates with owner authorization, transparent fee breakdown, and direct tour scheduling enabled.',
      highlights: [
        'Owner identity & parcel deed verified at submission',
        'Pre-tour disclosure summary ready',
        'Zero hidden buyer or applicant platform fees',
        'Direct scheduling enabled',
      ],
      agentName: 'Verified Owner / Advisor',
      agentRole: 'Direct Listing Host',
      agentLicense: 'PLOTIFY-DIRECT',
      mapX: Math.min(88, Math.max(12, coords.x + (Math.random() * 6 - 3))),
      mapY: Math.min(88, Math.max(12, coords.y + (Math.random() * 6 - 3))),
      status: 'Active',
      floorplan: [
        { name: 'Main Living / Buildable Pad', dimensions: '24\' × 18\'', areaSqFt: 432, x: 12, y: 14, w: 44, h: 40 },
        { name: 'Kitchen / Setback Zone', dimensions: '16\' × 14\'', areaSqFt: 224, x: 56, y: 14, w: 32, h: 40 },
      ],
    };

    onCreateProperty(newProperty);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="list-property-heading"
    >
      <div className="bg-white w-full max-w-xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 id="list-property-heading" className="text-lg font-semibold text-[#0B2545]" style={{ fontFamily: 'var(--font-sans)' }}>
              Publish on Plotify Real Estates
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Publishes immediately into the live marketplace and interactive parcel map.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close listing form"
            className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
            {(['buy', 'rent'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  setIntent(mode);
                  setPrice(mode === 'rent' ? '4200' : '985000');
                }}
                className={`py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                  intent === mode ? 'bg-white text-[#0B2545] shadow-xs' : 'text-slate-600'
                }`}
              >
                {mode === 'buy' ? 'List for Sale' : 'List for Rent'}
              </button>
            ))}
          </div>

          <div>
            <label htmlFor="new-title" className="block text-xs font-medium text-slate-700 mb-1">
              Listing Headline
            </label>
            <input
              id="new-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sunlit Zilker Limestone Parcel or Home"
              className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2545] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="new-address" className="block text-xs font-medium text-slate-700 mb-1">
                Street Address or Parcel ID
              </label>
              <input
                id="new-address"
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="1904 Kinney Ave"
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0B2545] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="new-neighborhood" className="block text-xs font-medium text-slate-700 mb-1">
                Austin Neighborhood
              </label>
              <select
                id="new-neighborhood"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg cursor-pointer"
              >
                {Object.keys(NEIGHBORHOOD_COORDS).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="col-span-2 sm:col-span-2">
              <label htmlFor="new-price" className="block text-xs font-medium text-slate-700 mb-1">
                {intent === 'buy' ? 'Asking Price ($)' : 'Monthly Rent ($)'}
              </label>
              <input
                id="new-price"
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="new-beds" className="block text-xs font-medium text-slate-700 mb-1">
                Beds
              </label>
              <input
                id="new-beds"
                type="number"
                min={0}
                max={10}
                value={beds}
                onChange={(e) => setBeds(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="new-baths" className="block text-xs font-medium text-slate-700 mb-1">
                Baths
              </label>
              <input
                id="new-baths"
                type="number"
                step="0.5"
                min={0}
                max={10}
                value={baths}
                onChange={(e) => setBaths(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="new-type" className="block text-xs font-medium text-slate-700 mb-1">
                Property Type
              </label>
              <select
                id="new-type"
                value={type}
                onChange={(e) => setType(e.target.value as PropertyType)}
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg cursor-pointer"
              >
                <option value="Single Family">Single Family</option>
                <option value="Modern Villa">Modern Villa</option>
                <option value="Loft / Condo">Loft / Condo</option>
                <option value="Bungalow">Bungalow</option>
                <option value="Land / Plot">Land / Plot</option>
              </select>
            </div>

            <div>
              <label htmlFor="new-sqft" className="block text-xs font-medium text-slate-700 mb-1">
                Area (Sq Ft)
              </label>
              <input
                id="new-sqft"
                type="number"
                required
                value={sqft}
                onChange={(e) => setSqft(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] text-sm bg-slate-50 border border-slate-200 rounded-lg tabular-nums"
              />
            </div>
          </div>

          <label className="flex items-start gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={deedConfirmed}
              onChange={(e) => setDeedConfirmed(e.target.checked)}
              className="w-4 h-4 accent-[#0B2545] mt-0.5 cursor-pointer"
            />
            <span>
              I attest that I am the legal deeded owner or licensed advisor for this parcel/property ($49 Plotify Verified Pass).
            </span>
          </label>

          {error && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 min-h-[44px] border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#0B2545] hover:bg-[#143A66] text-white text-sm font-semibold rounded-lg cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Publish Verified Listing</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
