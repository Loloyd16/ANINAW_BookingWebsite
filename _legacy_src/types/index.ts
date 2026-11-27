export type EventType =
  | 'Wedding'
  | 'Debut'
  | 'Corporate Gala'
  | 'Concert / Event'
  | 'Brand Shoot';

export type SessionRoleType =
  | 'Main Event Photography'
  | 'Main Event Videography'
  | 'Same-Day Edit (SDE) Specialist / Editor'
  | 'Drone / Aerial Coverage'
  | 'Prenup / Portrait Session';

export type CreatorEntityType = 'Studio' | 'Solo Freelancer';

export type VerifiedTier = 'Gold Verified' | 'Silver Verified';

export interface PortfolioItem {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface CreatorReview {
  id: string;
  author: string;
  event: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Creator {
  id: string;
  name: string;
  tagline: string;
  entityType: CreatorEntityType;
  tier: VerifiedTier;
  location: string;
  yearsExperience: number;
  completedEvents: number;
  rating: number;
  reviewCount: number;
  roleRates: Partial<Record<SessionRoleType, number>>;
  unavailableDates: string[];
  equipment: string[];
  turnaround: string;
  bio: string;
  portfolio: PortfolioItem[];
  reviews: CreatorReview[];
}

export interface ServiceCatalogItem {
  role: SessionRoleType;
  shortTitle: string;
  description: string;
  typicalHours: string;
  startingFrom: number;
}

export interface AddOnItem {
  id: string;
  name: string;
  description: string;
  price: number;
  unitLabel: string;
  applicableRoles: SessionRoleType[];
}

export interface EventDetails {
  eventType: EventType;
  eventDate: string;
  venue: string;
}

export interface SessionSlot {
  id: string;
  role: SessionRoleType;
  assignedCreatorId: string | null;
  selectedAddOnIds: string[];
}

export interface DispatchedSlotSegment {
  slotId: string;
  role: SessionRoleType;
  creator: Creator;
  baseRate: number;
  addOns: AddOnItem[];
  slotTotal: number;
  dispatchStatus: 'Dispatched • Awaiting Prep' | 'Accepted by Talent';
}

export interface ConfirmedOrder {
  referenceId: string;
  createdAt: string;
  eventDetails: EventDetails;
  segments: DispatchedSlotSegment[];
  subtotal: number;
  platformFee: number;
  operationalExpense: number;
  grandTotal: number;
}
