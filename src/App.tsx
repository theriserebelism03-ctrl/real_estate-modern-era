import { useState } from 'react';
import { AgentDashboard } from './components/AgentDashboard';
import { AuthModal } from './components/AuthModal';
import { BlueprintView } from './components/BlueprintView';
import { HomePage } from './components/HomePage';
import { ListPropertyModal } from './components/ListPropertyModal';
import { ListingsPage } from './components/ListingsPage';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { TopBar } from './components/TopBar';
import { INITIAL_PROPERTIES, INITIAL_TOURS } from './data/properties';
import {
  AppView,
  FilterState,
  ListingIntent,
  ListingStatus,
  Property,
  TourRequest,
  UserSession,
} from './types/property';

const DEFAULT_FILTERS: FilterState = {
  intent: 'all',
  query: '',
  type: 'All',
  minBeds: 0,
  maxPrice: 5000000,
  verifiedOnly: false,
  virtualTourOnly: false,
  sortBy: 'featured',
};

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [tours, setTours] = useState<TourRequest[]>(INITIAL_TOURS);
  const [savedIds, setSavedIds] = useState<string[]>(['vh-101']);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [listModalOpen, setListModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [user, setUser] = useState<UserSession | null>(null);

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleHeroSearch = (params: {
    intent: 'all' | ListingIntent;
    query: string;
    maxPrice: number;
  }) => {
    setFilters({
      ...DEFAULT_FILTERS,
      intent: params.intent,
      query: params.query,
      maxPrice: params.maxPrice,
    });
    setActiveView('listings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookTour = (
    payload: Omit<TourRequest, 'id' | 'status' | 'createdAt'>
  ): TourRequest => {
    const newTour: TourRequest = {
      ...payload,
      id: `PLT-${Math.floor(4100 + Math.random() * 899)}`,
      status: 'Pending',
      createdAt: 'Just now',
    };
    setTours((prev) => [newTour, ...prev]);
    return newTour;
  };

  const handleCreateProperty = (newProp: Property) => {
    setProperties((prev) => [newProp, ...prev]);
    setListModalOpen(false);
    setActiveView('listings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateStatus = (id: string, status: ListingStatus) => {
    setProperties((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  };

  const handleDeleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
    if (selectedProperty?.id === id) {
      setSelectedProperty(null);
    }
  };

  const handleUpdateTourStatus = (tourId: string, status: TourRequest['status']) => {
    setTours((prev) => prev.map((t) => (t.id === tourId ? { ...t, status } : t)));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
      <TopBar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenListModal={() => setListModalOpen(true)}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        user={user}
        savedCount={savedIds.length}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomePage
            properties={properties}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onSelectProperty={setSelectedProperty}
            onSearchSubmit={handleHeroSearch}
            onNavigateListings={() => handleNavigate('listings')}
            onOpenBlueprint={() => handleNavigate('blueprint')}
          />
        )}

        {activeView === 'listings' && (
          <ListingsPage
            properties={properties}
            filters={filters}
            savedIds={savedIds}
            onFilterChange={setFilters}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            onToggleSave={handleToggleSave}
            onSelectProperty={setSelectedProperty}
          />
        )}

        {activeView === 'dashboard' && (
          <AgentDashboard
            properties={properties}
            tours={tours}
            onOpenListModal={() => setListModalOpen(true)}
            onUpdateStatus={handleUpdateStatus}
            onDeleteProperty={handleDeleteProperty}
            onSelectProperty={setSelectedProperty}
            onUpdateTourStatus={handleUpdateTourStatus}
          />
        )}

        {activeView === 'blueprint' && <BlueprintView />}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-3">
            <img
              src="/assets/aistudio/image_8c98f233.png"
              alt="Plotify Real Estates crest"
              className="w-7 h-7 rounded-full object-cover border border-[#C59B27]/60 shrink-0"
            />
            <span
              className="text-sm font-semibold text-[#0B2545]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Plotify Real Estates
            </span>
            <span aria-hidden="true">·</span>
            <span>Your Land. Your Future.</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('listings')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Properties
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Agent Portal
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('blueprint')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Strategy &amp; Design System
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          isSaved={savedIds.includes(selectedProperty.id)}
          onClose={() => setSelectedProperty(null)}
          onToggleSave={handleToggleSave}
          onBookTour={handleBookTour}
        />
      )}

      {listModalOpen && (
        <ListPropertyModal
          onClose={() => setListModalOpen(false)}
          onCreateProperty={handleCreateProperty}
        />
      )}

      {authModalOpen && (
        <AuthModal
          currentUser={user}
          onClose={() => setAuthModalOpen(false)}
          onLogin={(session) => {
            setUser(session);
            setAuthModalOpen(false);
          }}
          onLogout={() => {
            setUser(null);
            setAuthModalOpen(false);
          }}
        />
      )}
    </div>
  );
}
