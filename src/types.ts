export type AppMode = 'client' | 'pro';

export type ClientTab = 'inicio' | 'profesionales' | 'reservas' | 'mi-perfil';

export type ClientSubView = 'none' | 'perfil-profesional' | 'reservar-servicio';

export type ProTab = 'servicios-disponibles' | 'agenda' | 'ganancias' | 'mi-cuenta';

export type TrackingStage = 'confirmado' | 'en-camino' | 'en-curso' | 'finalizado';

export type PaymentMethodId = 'yape-plin' | 'tarjeta' | 'efectivo';

export interface Review {
  id: string;
  author: string;
  initials: string;
  location: string;
  rating: number;
  dateLabel: string;
  comment: string;
}

export interface Specialist {
  id: string;
  name: string;
  shortName: string;
  age: number;
  roleTitle: string;
  specialtySubtitle: string;
  hourlyRate: number;
  rating: number;
  reviewCount: number;
  serviceCount: number;
  district: string;
  distanceKm: number;
  avatar: string;
  availableToday: boolean;
  availabilityLabel: string;
  availabilityBanner: string;
  petFriendly: boolean;
  ecoProducts: boolean;
  ironingExpert: boolean;
  experienceYears: number;
  punctuality: string;
  quotePreview: string;
  bio: string[];
  specialties: { icon: string; label: string }[];
  coverageZones: string[];
  reviews: Review[];
  categories: string[];
}

export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  priceFrom: number;
  icon: string;
  bgClass: string;
  iconColorClass: string;
}

export interface ClientAddress {
  id: string;
  label: string;
  street: string;
  district: string;
  reference: string;
}

export interface ClientBooking {
  id: string;
  code: string;
  pin: string;
  specialistId: string;
  serviceTitle: string;
  dateLabel: string;
  shiftLabel: string;
  timeRange: string;
  durationHours: number;
  dormCount: number;
  bathCount: number;
  includeSupplies: boolean;
  includeIroning: boolean;
  address: ClientAddress;
  accessNotes: string;
  paymentMethod: PaymentMethodId;
  totalAmount: number;
  stage: TrackingStage;
  etaTime: string;
  etaMinutes: number;
  transportMode: string;
}

export interface AvailableShift {
  id: string;
  title: string;
  district: string;
  addressHint: string;
  distanceKm: number;
  netPay: number;
  hours: number;
  timeLabel: string;
  dayKey: string;
  clientName: string;
  clientRating: number;
  petNote?: string;
  suppliesNote: string;
  homeSizeNote: string;
  isUrgent?: boolean;
  badgeIcon: string;
  badgeLabel: string;
}

export interface ScheduledShift {
  id: string;
  dayKey: string;
  dayTitle: string;
  title: string;
  status: 'confirmado' | 'en-camino' | 'en-curso' | 'finalizado';
  countdownLabel?: string;
  timeRange: string;
  hoursLabel: string;
  clientName: string;
  clientAvatar: string;
  clientRating: number;
  address: string;
  district: string;
  earnings: number;
  payoutMethodLabel: string;
  payoutTimingLabel: string;
  instructions: string;
  transitLabel?: string;
  pinCode: string;
  isPrimary?: boolean;
}

export interface PayoutMethod {
  id: string;
  type: 'yape' | 'bank';
  title: string;
  badge: string;
  details: string;
  isPrimary?: boolean;
}

export interface WalletTransaction {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  isCredit: boolean;
  durationOrStatus: string;
  tipAmount?: number;
  paidVia?: string;
  icon: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'specialist';
  text: string;
  time: string;
}
