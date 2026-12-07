import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const COLOR_TOKENS = [
  { name: 'Canvas Alabaster', hex: '#F8F9FA', role: '60% Dominant Neutral Background' },
  { name: 'Surface Pure White', hex: '#FFFFFF', role: '30% Card & Modal Surface' },
  { name: 'Structural Hairline', hex: '#E2E8F0', role: 'Borders & Grid Dividers' },
  { name: 'Twilight Navy', hex: '#0B2545', role: '10% Primary Brand & CTA Ink' },
  { name: 'Plotify Gold', hex: '#C59B27', role: 'Crest & Active Map Highlight' },
  { name: 'Verification Pine', hex: '#0F5A46', role: 'Deed & Survey Trust Checks' },
];

export function BlueprintView() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header with Official Crest */}
      <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-[#9A7414] mb-2">
            Plotify Real Estates · Your Land. Your Future.
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium text-[#0B2545] tracking-tight">
            Business Plan, UX Flows &amp; Design System
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Complete startup blueprint for Plotify Real Estates—a deed-verified residential land and home marketplace launching in Austin, TX.
          </p>
        </div>

        <img
          src="/assets/aistudio/image_8c98f233.png"
          alt="Plotify Real Estates crest"
          className="w-24 h-24 rounded-full object-cover border-2 border-[#C59B27] shrink-0 shadow-sm"
        />
      </div>

      {/* Part 1: Startup Business Plan */}
      <section className="space-y-6">
        <h2 className="text-2xl font-medium text-[#0B2545]">Part 1: Startup Business Plan</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">01. Value Proposition &amp; Differentiation</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Incumbents monetize duplicate buyer leads and allow unverified land or rental scams. Plotify Real Estates enforces county parcel deed &amp; ALTA survey verification prior to publishing, pairing every plot and home with zoning specs and direct host tour booking.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">02. Revenue Streams &amp; Unit Pricing</h3>
            <ul className="text-sm text-slate-600 space-y-1.5 tabular-nums">
              <li>• Verified Land / Rental Listing Pass: $49 / 45 days</li>
              <li>• Seller Direct / Boutique Package: $149 setup + 1.0% closing fee</li>
              <li>• Neighborhood Featured Placement: $199 / mo per zip code</li>
              <li>• Partner Mortgage &amp; Title Origination Referral: $450 / closed loan</li>
            </ul>
          </div>
        </div>

        {/* Personas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-semibold text-[#0F5A46]">Persona 1 · First-Time Buyer</p>
            <h4 className="text-base font-semibold text-slate-900">Hannah &amp; Devon (29–34)</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Dual-income professionals buying $650k–$1.2M homes or custom-build lots. Pain points: under-disclosed repairs, bidding wars, and portal lead spam.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-semibold text-[#0F5A46]">Persona 2 · Relocating Renter</p>
            <h4 className="text-base font-semibold text-slate-900">Liam O&apos;Connor (31)</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Relocating to Austin ($3,500–$6,000/mo budget). Pain points: fake deposit scams, wasted $75 application fees, and outdated floorplans.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-semibold text-[#0F5A46]">Persona 3 · Land &amp; Unit Owner</p>
            <h4 className="text-base font-semibold text-slate-900">Nadia Patel (42)</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Holds residential infill parcels and rental units. Pain points: 6% traditional commissions and unqualified tour no-shows.
            </p>
          </div>
        </div>

        {/* 90-Day GTM & Risks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">03. First 90-Day Go-to-Market Plan</h3>
            <ul className="text-sm text-slate-600 space-y-2">
              <li><strong>Days 1–30 (Supply Seed):</strong> Onboard 75 verified Austin homes and buildable parcels across Westlake, Barton Hills, and Downtown using free launch passes.</li>
              <li><strong>Days 31–60 (Demand Wedge):</strong> Partner with 6 Austin employer relocation desks and local custom homebuilders; target zero-fee buyer search campaigns.</li>
              <li><strong>Days 61–90 (Monetization):</strong> Activate $49 listing passes, title escrow integrations, and mortgage referral links inside property calculators.</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">04. Legal, Compliance &amp; Key Risks</h3>
            <ul className="text-sm text-slate-600 space-y-2">
              <li><strong>TREC Licensing:</strong> Operate MVP as a verified listing marketplace + licensed partner brokerage referral until direct state brokerage registration is active.</li>
              <li><strong>Fair Housing Act Compliance:</strong> Automated copy screening to block discriminatory phrasing across all listings.</li>
              <li><strong>RESPA Section 8:</strong> Written Affiliated Business Arrangement disclosures on all lender and title referrals.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Part 2: UI/UX & Design System */}
      <section className="space-y-6 border-t border-slate-200 pt-10">
        <h2 className="text-2xl font-medium text-[#0B2545]">Part 2: Design System &amp; UX Architecture</h2>

        {/* Live Color Palette Tokens */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">Plotify Color System (60-30-10 Allocation)</h3>
            <span className="text-xs text-slate-500">Click any swatch to copy hex</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {COLOR_TOKENS.map((token) => (
              <button
                key={token.hex}
                type="button"
                onClick={() => handleCopy(token.hex)}
                className="text-left group border border-slate-200 rounded-lg overflow-hidden hover:border-slate-300 cursor-pointer"
              >
                <div
                  className="h-16 w-full border-b border-slate-200"
                  style={{ backgroundColor: token.hex }}
                />
                <div className="p-2.5 space-y-0.5">
                  <div className="flex items-center justify-between text-xs font-mono font-medium text-slate-900">
                    <span>{token.hex}</span>
                    {copiedHex === token.hex ? (
                      <Check className="w-3.5 h-3.5 text-[#0F5A46]" />
                    ) : (
                      <Copy className="w-3 h-3 text-slate-400 group-hover:text-slate-700" />
                    )}
                  </div>
                  <p className="text-xs font-semibold text-slate-800 truncate">{token.name}</p>
                  <p className="text-[11px] text-slate-500 leading-tight">{token.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Typography & Site Map */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-semibold text-slate-900">Typography Hierarchy (2+1 System)</h3>
            <div className="space-y-3 pt-1">
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs text-slate-500 mb-1">Display Serif · Fraunces</p>
                <p className="text-2xl font-medium text-[#0B2545]" style={{ fontFamily: 'var(--font-display)' }}>
                  Your land. Your future.
                </p>
              </div>
              <div className="pb-3 border-b border-slate-100">
                <p className="text-xs text-slate-500 mb-1">UI &amp; Body Sans · Plus Jakarta Sans</p>
                <p className="text-sm text-slate-700">
                  Clean 15–16px body prose with 1.5x line-height and 44px touch targets.
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Tabular Data · JetBrains Mono</p>
                <p className="text-base font-medium text-slate-900 tabular-nums" style={{ fontFamily: 'var(--font-mono)' }}>
                  $1,840,000 · 1.4 Acres · 6.25% APR
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-semibold text-slate-900">Site Map &amp; Core User Flows</h3>
            <ul className="text-sm text-slate-600 space-y-2">
              <li><strong>1. Search Flow:</strong> Home Hero Search → Marketplace Split View → Map Pin / Filter Sync → Property Detail.</li>
              <li><strong>2. Tour Conversion Flow:</strong> Property Detail → Floorplan / Parcel Survey Check → Monthly Estimator → Tour Request (#PLT-ID).</li>
              <li><strong>3. Supply Onboarding Flow:</strong> Header CTA (List Property) → Deed Attestation Form → Live Catalog &amp; Agent Dashboard Sync.</li>
              <li><strong>4. Accessibility Rules:</strong> WCAG AA contrast (&ge;4.5:1), focus-visible rings, keyboard modals, tabular numerals, reduced-motion support.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
