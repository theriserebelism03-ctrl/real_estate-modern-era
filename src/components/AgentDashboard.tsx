import { Check, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { ListingStatus, Property, TourRequest } from '../types/property';
import { formatPropertyPrice } from './PropertyCard';

interface AgentDashboardProps {
  properties: Property[];
  tours: TourRequest[];
  onOpenListModal: () => void;
  onUpdateStatus: (id: string, status: ListingStatus) => void;
  onDeleteProperty: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onUpdateTourStatus: (tourId: string, status: TourRequest['status']) => void;
}

export function AgentDashboard({
  properties,
  tours,
  onOpenListModal,
  onUpdateStatus,
  onDeleteProperty,
  onSelectProperty,
  onUpdateTourStatus,
}: AgentDashboardProps) {
  const activeCount = properties.filter((p) => p.status === 'Active').length;
  const pendingTours = tours.filter((t) => t.status === 'Pending').length;
  const totalValue = properties
    .filter((p) => p.intent === 'buy' && p.status === 'Active')
    .reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-medium text-[#0B2545] tracking-tight">
            Plotify Agent &amp; Owner Dashboard
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage verified land parcels &amp; residences, update status, and confirm incoming tour bookings.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenListModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] bg-[#0B2545] hover:bg-[#143A66] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Verified Listing</span>
        </button>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-5">
          <p className="text-xs text-slate-500">Active Listings</p>
          <p
            className="text-2xl font-medium text-slate-900 tabular-nums mt-1"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {activeCount}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500">Total Tour Bookings</p>
          <p
            className="text-2xl font-medium text-slate-900 tabular-nums mt-1"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {tours.length}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500">Awaiting Confirmation</p>
          <p
            className="text-2xl font-medium text-[#0F5A46] tabular-nums mt-1"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {pendingTours}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500">Active Sale Portfolio</p>
          <p
            className="text-2xl font-medium text-slate-900 tabular-nums mt-1"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            ${(totalValue / 1000000).toFixed(2)}M
          </p>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Inventory Management Table */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900" style={{ fontFamily: 'var(--font-sans)' }}>
              Managed Properties
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">{properties.length} total</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-500 bg-slate-50/70">
                  <th className="py-3 px-4 font-medium">Property</th>
                  <th className="py-3 px-4 font-medium">Price</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {properties.map((prop) => (
                  <tr key={prop.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => onSelectProperty(prop)}
                        className="text-left group cursor-pointer"
                      >
                        <p className="font-semibold text-slate-900 group-hover:text-[#0F5A46] line-clamp-1">
                          {prop.title}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#0F5A46]" />
                          <span>{prop.neighborhood} · {prop.intent === 'buy' ? 'Sale' : 'Rent'}</span>
                        </p>
                      </button>
                    </td>
                    <td
                      className="py-3.5 px-4 font-medium text-slate-900 tabular-nums whitespace-nowrap"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatPropertyPrice(prop.price, prop.intent)}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        aria-label={`Status for ${prop.title}`}
                        value={prop.status}
                        onChange={(e) => onUpdateStatus(prop.id, e.target.value as ListingStatus)}
                        className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-md text-slate-800 cursor-pointer"
                      >
                        <option value="Active">Active</option>
                        <option value="Under Offer">Under Offer</option>
                        <option value="Draft">Draft</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteProperty(prop.id)}
                        aria-label={`Delete ${prop.title}`}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tour Requests Queue */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900" style={{ fontFamily: 'var(--font-sans)' }}>
              Incoming Tour Requests
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">{tours.length} requests</span>
          </div>

          <div className="divide-y divide-slate-100">
            {tours.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No tour requests scheduled yet. Open any property listing to book a tour.
              </div>
            ) : (
              tours.map((tour) => (
                <div key={tour.id} className="p-4 sm:p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500 tabular-nums">
                        #{tour.id} · {tour.tourType} · {tour.createdAt}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 mt-0.5">
                        {tour.visitorName}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                        {tour.propertyTitle}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold shrink-0 ${
                        tour.status === 'Confirmed'
                          ? 'text-[#0F5A46]'
                          : tour.status === 'Rescheduled'
                          ? 'text-amber-700'
                          : 'text-slate-600'
                      }`}
                    >
                      {tour.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                    <span className="text-slate-700 tabular-nums font-medium">
                      {tour.preferredDate} at {tour.preferredTime}
                    </span>

                    <div className="flex items-center gap-2">
                      {tour.status !== 'Confirmed' && (
                        <button
                          type="button"
                          onClick={() => onUpdateTourStatus(tour.id, 'Confirmed')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#0F5A46] text-white font-semibold rounded-md hover:bg-[#0B4234] cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Confirm</span>
                        </button>
                      )}
                      {tour.status !== 'Rescheduled' && (
                        <button
                          type="button"
                          onClick={() => onUpdateTourStatus(tour.id, 'Rescheduled')}
                          className="px-2.5 py-1.5 border border-slate-200 text-slate-700 font-medium rounded-md hover:bg-slate-50 cursor-pointer"
                        >
                          Reschedule
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
