export type Language = 'fr' | 'id' | 'en';

export type Currency = 'EUR' | 'IDR' | 'USD';

export type LocalizedText = Record<Language, string>;

export type BookingCategory = 'room' | 'spa' | 'ballroom' | 'zoo' | 'dining' | 'guide' | 'event';

export interface Room {
  id: string;
  tier: LocalizedText;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  image: string;
  aspectRatio: '16:9' | '4:3';
  areaSqm: number;
  maxGuests: number;
  bedType: LocalizedText;
  viewType: LocalizedText;
  priceEur: number;
  highlights: Record<Language, string[]>;
  virtualTourNotes: Record<Language, string[]>;
}

export interface Dish {
  id: string;
  name: string;
  origin: LocalizedText;
  chefNote: LocalizedText;
  description: LocalizedText;
  ingredients: LocalizedText;
  image: string;
  aspectRatio: '4:3' | '16:9';
  pairing: LocalizedText;
}

export interface CulturalEvent {
  id: string;
  season: LocalizedText;
  title: LocalizedText;
  artist: string;
  venue: LocalizedText;
  description: LocalizedText;
  image: string;
  aspectRatio: '4:3' | '16:9';
}

export interface Ballroom {
  id: string;
  name: LocalizedText;
  category: LocalizedText;
  capacityBanquet: number;
  capacityTheater: number;
  areaSqm: number;
  description: LocalizedText;
  image: string;
  aspectRatio: '16:9' | '4:3';
  features: Record<Language, string[]>;
}

export interface ZooAnimal {
  id: string;
  commonName: LocalizedText;
  scientificName: string;
  status: LocalizedText;
  habitat: LocalizedText;
  description: LocalizedText;
  ecoFact: LocalizedText;
  image: string;
  aspectRatio: '4:3' | '16:9';
}

export interface WellnessSpace {
  id: string;
  name: LocalizedText;
  hours: string;
  description: LocalizedText;
  treatments: Record<Language, string[]>;
  image: string;
  aspectRatio: '4:3' | '16:9';
}

export interface MapLandmark {
  id: string;
  category: 'hotel' | 'culture' | 'shopping' | 'transit' | 'access';
  name: LocalizedText;
  subtitle: LocalizedText;
  distanceLabel: LocalizedText;
  walkMinutes?: number;
  driveMinutes?: number;
  coordinates: string;
  svgX: number;
  svgY: number;
  directions: LocalizedText;
}

export interface TourPackage {
  id: string;
  title: LocalizedText;
  duration: LocalizedText;
  languages: string;
  description: LocalizedText;
  stops: Record<Language, string[]>;
  priceEur: number;
  image: string;
}

export interface GalleryItem {
  id: string;
  category: 'architecture' | 'suites' | 'gastronomy' | 'zoo' | 'events' | 'wellness';
  title: LocalizedText;
  caption: LocalizedText;
  image: string;
  aspectRatio: '16:9' | '4:3';
}

export interface BookingRecord {
  id: string;
  createdAt: string;
  category: BookingCategory;
  itemTitle: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkInDate: string;
  checkOutDate?: string;
  guests: number;
  options: string[];
  specialRequests: string;
  totalEur: number;
  status: 'confirmed';
}
