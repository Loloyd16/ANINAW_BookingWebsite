export type EventType =
  | 'Wedding'
  | 'Debut'
  | 'Birthday'
  | 'Corporate'
  | 'Concert'
  | 'Portrait';

export interface Package {
  id: string;
  name: string;
  hours: number;
  price: number;
  includes: string[];
  popular?: boolean;
}

export interface Review {
  author: string;
  event: string;
  rating: number;
  text: string;
  date: string;
}

export interface Photographer {
  id: string;
  name: string;
  headline: string;
  city: string;
  avatar: string;
  cover: string;
  gallery: string[];
  eventTypes: EventType[];
  rating: number;
  reviewCount: number;
  yearsExperience: number;
  eventsCovered: number;
  responseTime: string;
  delivery: string;
  bio: string;
  gear: string[];
  packages: Package[];
  unavailableDates: string[]; // YYYY-MM-DD
  reviews: Review[];
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled';

export interface Booking {
  ref: string;
  createdAt: string; // ISO
  status: BookingStatus;
  photographerId: string;
  packageId: string;
  eventType: EventType;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  venue: string;
  guests: string;
  notes: string;
  client: { name: string; email: string; phone: string };
  total: number;
}
