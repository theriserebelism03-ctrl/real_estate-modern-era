export type ListingIntent = 'buy' | 'rent';

export type PropertyType = 'Single Family' | 'Loft / Condo' | 'Modern Villa' | 'Bungalow' | 'Land / Plot';

export type ListingStatus = 'Active' | 'Under Offer' | 'Draft';

export type AppView = 'home' | 'listings' | 'dashboard' | 'blueprint';

export interface FloorplanRoom {
  name: string;
  dimensions: string;
  areaSqFt: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Property {
  id: string;
  title: string;
  address: string;
  neighborhood: string;
  city: string;
  intent: ListingIntent;
  type: PropertyType;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  parcelAcres?: number;
  isParcelSurvey?: boolean;
  yearBuilt: number;
  lotSqFt: number;
  hoaMonthly: number;
  taxAnnual: number;
  imageUrl: string;
  deedVerified: boolean;
  verifiedDate: string;
  inspectionGrade: string;
  virtualTourReady: boolean;
  walkScore: number;
  transitScore: number;
  schoolRating: string;
  description: string;
  highlights: string[];
  agentName: string;
  agentRole: string;
  agentLicense: string;
  mapX: number; // 0-100 percentage on map canvas
  mapY: number; // 0-100 percentage on map canvas
  status: ListingStatus;
  floorplan: FloorplanRoom[];
}

export interface TourRequest {
  id: string;
  propertyId: string;
  propertyTitle: string;
  visitorName: string;
  visitorEmail: string;
  tourType: 'In-Person' | 'Live Video';
  preferredDate: string;
  preferredTime: string;
  status: 'Pending' | 'Confirmed' | 'Rescheduled';
  createdAt: string;
}

export interface FilterState {
  intent: 'all' | ListingIntent;
  query: string;
  type: 'All' | PropertyType;
  minBeds: number;
  maxPrice: number;
  verifiedOnly: boolean;
  virtualTourOnly: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'sqft-desc';
}

export interface UserSession {
  name: string;
  email: string;
  role: 'Buyer / Renter' | 'Agent / Owner';
}
