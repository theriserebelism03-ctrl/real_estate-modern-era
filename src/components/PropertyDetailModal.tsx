import { useState } from 'react';
import {
  Bookmark,
  Calendar,
  CheckCircle2,
  Compass,
  FileCheck2,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Property, TourRequest } from '../types/property';
import { formatPropertyPrice } from './PropertyCard';

interface PropertyDetailModalProps {
  property: Property;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onBookTour: (tour: Omit<TourRequest, 'id' | 'status' | 'createdAt'>) => TourRequest;
}

const TOUR_STAGES = [
  {
    room: 'Main Living Pavilion',
    exposure: 'South-East Natural Daylight · 12\'6" Ceiling Height',
    notes: 'Acoustic double-glazed steel framing with wide-plank white oak flooring.',
  },
  {
    room: 'Culinary Kitchen & Island',
    exposure: 'Integrated Induction · Honed Quartzite Surfaces',
    notes: 'Walk-in pantry and flush-panel cabinetry with soft-close brass hardware.',
  },
  {
    room: 'Outdoor Terrace & Courtyard',
    exposure: 'Native Live Oak Canopy · Privacy Limestone Wall',
    notes: 'Covered architectural overhang engineered for afternoon shade.',
  },
];

export function PropertyDetailModal({
  property,
  isSaved,
  onClose,
  onToggleSave,
  onBookTour,
}: PropertyDetailModalProps) {
  const [mediaTab, setMediaTab] = useState<'photo' | 'floorplan' | 'tour360'>('photo');
  const [tourStageIndex, setTourStageIndex] = useState(0);

  // Mortgage Calculator State
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.25);

  // Tour Request Form State
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [tourType, setTourType] = useState<'In-Person' | 'Live Video'>('In-Person');
  const [preferredDate, setPreferredDate] = useState('2026-12-14');
  const [preferredTime, setPreferredTime] = useState('11:00 AM');
  const [formError, setFormError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<TourRequest | null>(null);

  // Monthly payment math (Buy only)
  const principal = property.price * (1 - downPaymentPct / 100);
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = 30 * 12;
  const monthlyPI =
    monthlyRate > 0
      ? (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
        (Math.pow(1 + monthlyRate, numPayments) - 1)
      : principal / numPayments;
  const monthlyTax = property.taxAnnual / 12;
  const estimatedMonthly = Math.round(monthlyPI + monthlyTax + property.hoaMonthly);

  const handleSubmitTour = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim() || !visitorEmail.includes('@')) {
      setFormError('Please enter your full name and a valid email address.');
      return;
    }
    setFormError('');
    const created = onBookTour({
      propertyId: property.id,
      propertyTitle: property.title,
      visitorName: visitorName.trim(),
      visitorEmail: visitorEmail.trim(),
      tourType,
      preferredDate,
      preferredTime,
    });
    setConfirmedBooking(created);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4 lg:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-property-title"
    >
      <div className="bg-[#F8F9FA] w-full max-w-[1160px] max-h-full sm:max-h-[92vh] sm:rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
        {/* Top Modal Action Bar */}
        <div className="bg-white border-b border-slate-200 px-5 py-3.5 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-600 truncate">
            <span className="font-semibold text-[#0F5A46] inline-flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" />
              <span>{property.verifiedDate}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{property.address}, {property.city}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(property.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border text-xs font-semibold cursor-pointer ${
                isSaved
                  ? 'bg-[#0F5A46] text-white border-[#0F5A46]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Split */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Media Gallery + Floorplan + Specs + Verification */}
            <div className="lg:col-span-7 space-y-6">
              {/* Media Mode Switcher */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 bg-slate-50/60">
                  <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setMediaTab('photo')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                        mediaTab === 'photo' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Photography
                    </button>
                    <button
                      type="button"
                      onClick={() => setMediaTab('floorplan')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                        mediaTab === 'floorplan' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Floorplan Blueprint
                    </button>
                    <button
                      type="button"
                      onClick={() => setMediaTab('tour360')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                        mediaTab === 'tour360' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Virtual Walkthrough
                    </button>
                  </div>

                  <span className="hidden sm:inline text-xs text-slate-500 tabular-nums">
                    {property.sqft.toLocaleString()} sq ft total
                  </span>
                </div>

                {/* Active Media Canvas */}
                {mediaTab === 'photo' && (
                  <div className="aspect-[4/3] bg-slate-100">
                    <img
                      src={property.imageUrl}
                      alt={property.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {mediaTab === 'floorplan' && (
                  <div className="aspect-[4/3] bg-[#F4F6F5] p-5 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span className="font-semibold text-slate-900">
                        Architectural Schematic · {property.type}
                      </span>
                      <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)' }}>
                        Scale 1:100 · {property.beds} BD / {property.baths} BA
                      </span>
                    </div>
                    <svg viewBox="0 0 100 100" className="w-full h-full max-h-[340px]">
                      <rect x="6" y="8" width="88" height="84" fill="#FFFFFF" stroke="#0F172A" strokeWidth="0.9" />
                      {property.floorplan.map((room) => (
                        <g key={room.name}>
                          <rect
                            x={room.x}
                            y={room.y}
                            width={room.w}
                            height={room.h}
                            fill="#F8FAFC"
                            stroke="#475569"
                            strokeWidth="0.6"
                          />
                          <text
                            x={room.x + room.w / 2}
                            y={room.y + room.h / 2 - 2}
                            textAnchor="middle"
                            fontSize="3.2"
                            fontWeight="600"
                            fill="#0F172A"
                          >
                            {room.name}
                          </text>
                          <text
                            x={room.x + room.w / 2}
                            y={room.y + room.h / 2 + 3.5}
                            textAnchor="middle"
                            fontSize="2.6"
                            fill="#0F5A46"
                          >
                            {room.dimensions} · {room.areaSqFt} sq ft
                          </text>
                        </g>
                      ))}
                    </svg>
                    <p className="text-[11px] text-slate-500">
                      Verified measurements certified during Plotify Real Estates pre-listing architectural scan.
                    </p>
                  </div>
                )}

                {mediaTab === 'tour360' && (
                  <div className="aspect-[4/3] bg-slate-900 text-white relative overflow-hidden flex flex-col justify-between p-5">
                    <img
                      src={property.imageUrl}
                      alt={`${property.title} interactive walkthrough`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105"
                    />
                    <div className="relative z-10 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
                        <Compass className="w-4 h-4" />
                        <span>Interactive Room Inspection</span>
                      </span>
                      <span className="tabular-nums text-slate-300">
                        Stop {tourStageIndex + 1} of {TOUR_STAGES.length}
                      </span>
                    </div>

                    <div className="relative z-10 bg-slate-950/85 border border-white/15 rounded-xl p-4 space-y-3">
                      <div>
                        <p className="text-xs text-emerald-300 font-medium">
                          {TOUR_STAGES[tourStageIndex].exposure}
                        </p>
                        <h3 className="text-base font-semibold text-white mt-0.5">
                          {TOUR_STAGES[tourStageIndex].room}
                        </h3>
                        <p className="text-xs text-slate-300 mt-1">
                          {TOUR_STAGES[tourStageIndex].notes}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {TOUR_STAGES.map((stage, idx) => (
                          <button
                            key={stage.room}
                            type="button"
                            onClick={() => setTourStageIndex(idx)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                              tourStageIndex === idx
                                ? 'bg-[#0F5A46] text-white'
                                : 'bg-white/10 text-slate-200 hover:bg-white/20'
                            }`}
                          >
                            {idx + 1}. {stage.room.split(' ')[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Property Header & Description */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                      <span className="font-semibold text-[#0F5A46]">
                        {property.intent === 'buy' ? 'For Sale' : 'For Rent'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{property.neighborhood}</span>
                      <span aria-hidden="true">·</span>
                      <span>Built {property.yearBuilt}</span>
                    </div>
                    <h2 id="detail-property-title" className="text-2xl sm:text-3xl font-medium text-slate-900">
                      {property.title}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1 inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span>{property.address}, {property.city}</span>
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <p
                      className="text-2xl font-medium text-slate-900 tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatPropertyPrice(property.price, property.intent)}
                    </p>
                    <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                      ${Math.round(property.price / property.sqft).toLocaleString()} / sq ft
                    </p>
                  </div>
                </div>

                {/* Spec Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-100 text-sm">
                  {property.type === 'Land / Plot' ? (
                    <>
                      <div>
                        <p className="text-xs text-slate-500">Parcel Size</p>
                        <p className="font-semibold text-slate-900 tabular-nums mt-0.5">
                          {property.parcelAcres} Acres
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Total Lot Area</p>
                        <p className="font-semibold text-slate-900 tabular-nums mt-0.5">
                          {property.sqft.toLocaleString()} sq ft
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Zoning Status</p>
                        <p className="font-semibold text-slate-900 mt-0.5">Residential Clear</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">School District</p>
                        <p className="font-semibold text-slate-900 tabular-nums mt-0.5">
                          {property.schoolRating}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <p className="text-xs text-slate-500">Bedrooms</p>
                        <p className="font-semibold text-slate-900 tabular-nums mt-0.5">{property.beds} Beds</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Bathrooms</p>
                        <p className="font-semibold text-slate-900 tabular-nums mt-0.5">{property.baths} Baths</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Interior Area</p>
                        <p className="font-semibold text-slate-900 tabular-nums mt-0.5">
                          {property.sqft.toLocaleString()} sq ft
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Walk / School</p>
                        <p className="font-semibold text-slate-900 tabular-nums mt-0.5">
                          {property.walkScore} Walk · {property.schoolRating.split(' ')[0]}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {property.description}
                </p>

                {/* Verified Highlights & Audit Ledger */}
                <div className="pt-2 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0F5A46]">
                    <FileCheck2 className="w-4 h-4" />
                    <span>Pre-Tour Verification Summary · {property.inspectionGrade}</span>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                    {property.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0F5A46] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Sticky Tour Booking + Monthly Payment Estimator */}
            <div className="lg:col-span-5 space-y-6">
              {/* Tour Booking Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Schedule a Verified Tour</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Direct with {property.agentName} · {property.agentRole}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">
                    {property.agentLicense}
                  </span>
                </div>

                {confirmedBooking ? (
                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0F5A46]">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Tour Request #{confirmedBooking.id} Submitted</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Confirmed for <strong>{confirmedBooking.visitorName}</strong> ({confirmedBooking.tourType}) on{' '}
                      <span className="tabular-nums">{confirmedBooking.preferredDate}</span> at{' '}
                      <span className="tabular-nums">{confirmedBooking.preferredTime}</span>. Added to the Agent Dashboard queue.
                    </p>
                    <button
                      type="button"
                      onClick={() => setConfirmedBooking(null)}
                      className="text-xs font-semibold text-[#0F5A46] hover:underline cursor-pointer"
                    >
                      Book another time slot
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitTour} className="space-y-4">
                    <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                      {(['In-Person', 'Live Video'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setTourType(mode)}
                          className={`py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                            tourType === mode ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="tour-date" className="block text-xs font-medium text-slate-700 mb-1">
                          Preferred Date
                        </label>
                        <div className="relative">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="tour-date"
                            type="date"
                            value={preferredDate}
                            onChange={(e) => setPreferredDate(e.target.value)}
                            className="w-full pl-8 pr-2 py-2 min-h-[40px] text-xs bg-slate-50 border border-slate-200 rounded-lg tabular-nums"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="tour-time" className="block text-xs font-medium text-slate-700 mb-1">
                          Time Slot
                        </label>
                        <select
                          id="tour-time"
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          className="w-full px-2.5 py-2 min-h-[40px] text-xs bg-slate-50 border border-slate-200 rounded-lg tabular-nums cursor-pointer"
                        >
                          <option value="09:30 AM">09:30 AM</option>
                          <option value="11:00 AM">11:00 AM</option>
                          <option value="02:00 PM">02:00 PM</option>
                          <option value="04:30 PM">04:30 PM</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="tour-name" className="block text-xs font-medium text-slate-700 mb-1">
                        Your Full Name
                      </label>
                      <input
                        id="tour-name"
                        type="text"
                        required
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full px-3 py-2 min-h-[40px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F5A46] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="tour-email" className="block text-xs font-medium text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        id="tour-email"
                        type="email"
                        required
                        value={visitorEmail}
                        onChange={(e) => setVisitorEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="w-full px-3 py-2 min-h-[40px] text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F5A46] focus:bg-white"
                      />
                    </div>

                    {formError && (
                      <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 min-h-[44px] bg-[#0B2545] hover:bg-[#143A66] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      Request {tourType} Tour
                    </button>
                  </form>
                )}
              </div>

              {/* Transparent Cost / Mortgage Estimator */}
              {property.intent === 'buy' && (
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-base font-semibold text-slate-900">Monthly Cost Estimator</h3>
                    <span
                      className="text-lg font-medium text-[#0F5A46] tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      ${estimatedMonthly.toLocaleString()}/mo
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="flex justify-between text-slate-600 mb-1">
                        <span>Down Payment</span>
                        <span className="font-medium text-slate-900 tabular-nums">
                          {downPaymentPct}% (${Math.round((property.price * downPaymentPct) / 100).toLocaleString()})
                        </span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={40}
                        step={5}
                        value={downPaymentPct}
                        onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                        aria-label="Down payment percentage"
                        className="w-full accent-[#0F5A46] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-slate-600 mb-1">
                        <span>30-Yr Fixed Interest Rate</span>
                        <span className="font-medium text-slate-900 tabular-nums">{interestRate.toFixed(2)}%</span>
                      </div>
                      <input
                        type="range"
                        min={4.5}
                        max={8.0}
                        step={0.25}
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        aria-label="Interest rate percentage"
                        className="w-full accent-[#0F5A46] cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600 tabular-nums">
                    <div className="flex justify-between">
                      <span>Principal &amp; Interest</span>
                      <span className="font-medium text-slate-900">${Math.round(monthlyPI).toLocaleString()}/mo</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Travis County Property Tax</span>
                      <span className="font-medium text-slate-900">${Math.round(monthlyTax).toLocaleString()}/mo</span>
                    </div>
                    <div className="flex justify-between">
                      <span>HOA Assessments</span>
                      <span className="font-medium text-slate-900">${property.hoaMonthly.toLocaleString()}/mo</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
