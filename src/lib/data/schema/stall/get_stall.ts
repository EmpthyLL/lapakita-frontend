import z from "zod";
import { basePaginationQuerySchema, PaginatedResponse } from "../base";
import {
  PaymentCycle,
  StallPermanenceType,
  StallPlacement,
  StallPropertyTypeValue,
} from "./constants/types";

/* ─── 1. DISCRIMINATED INTERFACES FOR STALL ENTITY (Match CompactStallResponse) ─── */

export interface StallLocationSummary {
  area: string;
  city: string;
  countryCode: string;
}

export interface BaseStall {
  id: string;
  title: string;
  imageUrl: string;
  location: StallLocationSummary;
  propertyType: StallPropertyTypeValue | string;
  placement: StallPlacement | string;
  cheapestPriceFormatted: string;
  cheapestPricePeriod: PaymentCycle | string;
  securityDeposit: number;
  allowedPaymentCycles?: (PaymentCycle | string)[];
  rating: number;
  reviewCount: number;
}

export interface StallSpace {
  sizeSqm: number;
  floorCount: number;
}

export interface StallLeaseSummary {
  minimumLeaseMonths: number;
  startDateOptions: string[];
}

export interface StallOperatingHours {
  open: string; // e.g. "10:00"
  close: string; // e.g. "22:00"
  is24Hours: boolean;
  operatingDays: string[];
  operatingDaysCount: number;
}

export interface StallEventSummary {
  startDate: string;
  endDate: string;
  durationDays: number;
  daysUntilEventStart: number;
  registrationDeadline: string;
  registrationDeadlineDays: number;
  totalSlots: number;
  availableSlots: number;
}

// 1. Permanent
export interface PermanentStall extends BaseStall {
  permanenceType: "permanent";
  space: StallSpace;
  lease: StallLeaseSummary;
}

// 2. Semi-Permanent
export interface SemiPermanentStall extends BaseStall {
  permanenceType: "semi-permanent";
  sizeSqm: number;
  lease: StallLeaseSummary;
  operatingHours: StallOperatingHours;
}

// 3. Temporary
export interface TemporaryStall extends BaseStall {
  permanenceType: "temporary";
  operatingHours: StallOperatingHours;
  event: StallEventSummary;
}

export type Stall = PermanentStall | SemiPermanentStall | TemporaryStall;

export type StallResponse = PaginatedResponse<Stall>;

/* ─── 2. SEARCH SCHEMA (Match dto.SearchStallRequest) ─── */

export const landmarkRadiusEntrySchema = z.object({
  landmark: z.string(),
  radius: z.string(),
});

export const stallSearchSchema = basePaginationQuerySchema.extend({
  // General & Location
  location: z.string().optional(),
  permanenceType: z.custom<StallPermanenceType>().optional(),
  landmarkEntries: z.array(landmarkRadiusEntrySchema).optional(),
  propertyType: z.array(z.custom<StallPropertyTypeValue>()).optional(),
  placement: z.union([z.custom<StallPlacement>(), z.literal("")]).optional(),
  businessType: z.string().optional(),
  facilities: z.array(z.string()).optional(),

  // Pricing
  rentRange: z.tuple([z.number(), z.number()]).optional(),
  depositRange: z.tuple([z.number(), z.number()]).optional(),
  paymentCycle: z.union([z.custom<PaymentCycle>(), z.literal("")]).optional(),

  // Space (Permanent & Semi-Permanent)
  sizeRange: z.tuple([z.number(), z.number()]).optional(),
  floorCountRange: z.tuple([z.number(), z.number()]).optional(),

  // Lease Rules (Permanent & Semi-Permanent)
  startDate: z.string().optional(),
  minLeasePeriod: z.string().optional(),

  // Operating Schedule - Counts (Semi-Permanent & Temporary)
  operatingDaysCount: z.number().nullable().optional(),
  operatingHoursCount: z.number().nullable().optional(),

  // Operating Schedule - Specifics (Semi-Permanent & Temporary)
  operatingDays: z.array(z.string()).optional(),
  openingTime: z.string().optional(),
  closingTime: z.string().optional(),
  is24Hours: z.boolean().optional(),

  // Event Meta (Temporary)
  eventDurationDays: z.number().nullable().optional(),
  minDaysBeforeEvent: z.number().nullable().optional(),
  registrationDeadline: z.string().optional(),

  sortBy: z.string().optional(),
});

export type StallSearchSchemaType = z.infer<typeof stallSearchSchema>;
