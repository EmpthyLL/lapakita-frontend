import {
  FacilityValue,
  LandmarkCategoryValue,
  PaymentCycle,
  StallPlacement,
  StallPropertyTypeValue,
} from "./constants/types";

export interface MultiPeriodPricing {
  eventRate?: number;
  monthlyRate?: number;
  quarterlyRate?: number;
  semesterlyRate?: number;
  yearlyRate?: number;
  securityDeposit: number;
  allowedPaymentCycles: (PaymentCycle | string)[];
}

export interface NearbyLandmark {
  categoryValue: LandmarkCategoryValue | string;
  name: string;
  distanceKm: number;
}

export interface OwnerProfileSummary {
  id: string;
  name: string;
  contactDialCode: string;
  contact: string;
  avatarUrl: string;
  rating: number;
  reviewCount: number;
  joinedYear: string;
}

export interface FacilityImage {
  id: string;
  url: string;
  caption: string;
}

export interface StallDimensions {
  lengthMeters: number;
  widthMeters: number;
}

export interface StallOperatingHoursDetail {
  openingTime: string;
  closingTime: string;
  is24Hours?: boolean;
  operatingDays: string[];
  operatingDaysCount: number;
}

export interface StallEventMeta {
  eventName: string;
  eventStartDate: string;
  eventEndDate: string;
  durationDays: number;
  daysUntilEventStart: number;
  registrationDeadline: string;
  registrationDeadlineDaysBefore: number;
  totalSlots: number;
  availableSlots: number;
}

export interface StallMedia {
  mainImage: string;
  facilityImages: FacilityImage[];
  virtualTour360Url?: string;
}

export interface StallAddress {
  street: string;
  suburb: string;
  district: string;
  city: string;
  country: string;
  countryCode: string;
  province: string;
  postalCode: string;
  mapUrl: string;
  embeddedMapUrl: string;
}

export interface PermanentLeaseRules {
  minimumLeaseMonths: number;
  startDateOptions: string[];
  utilityTerms: string;
}

export interface TemporaryLeaseRules {
  startDateOptions: string[];
  utilityTerms: string;
}

export interface BaseStallDetail {
  id: string;
  title: string;
  description: string;
  media: StallMedia;
  propertyType: string;
  propertyTypeValue: StallPropertyTypeValue | string;
  placement: StallPlacement | string;
  electricityCapacityVA: number;
  address: StallAddress;
  nearbyLandmarks: NearbyLandmark[];
  pricing: MultiPeriodPricing;
  facilityValues: (FacilityValue | string)[];
  houseRules: string[];
  rating: number;
  reviewCount: number;
  owner: OwnerProfileSummary;
}

// 1. Permanent Detail
export interface PermanentStallDetail extends BaseStallDetail {
  permanenceType: "permanent";
  sizeSqm: number;
  dimensions: StallDimensions;
  floorLevel: number;
  leaseRules: PermanentLeaseRules;
}

// 2. Semi-Permanent Detail
export interface SemiPermanentStallDetail extends BaseStallDetail {
  permanenceType: "semi-permanent";
  sizeSqm: number;
  parentComplexName: string;
  operatingHours: StallOperatingHoursDetail;
  leaseRules: PermanentLeaseRules;
}

// 3. Temporary Event Detail
export interface TemporaryStallDetail extends BaseStallDetail {
  permanenceType: "temporary";
  operatingHours: StallOperatingHoursDetail;
  eventMeta: StallEventMeta;
  leaseRules: TemporaryLeaseRules;
}

export type StallDetail =
  | PermanentStallDetail
  | SemiPermanentStallDetail
  | TemporaryStallDetail;
