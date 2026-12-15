/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { StallSearchSchemaType } from "@/lib/data/schema/stall/get_stall";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  DEFAULT_BEP_MONTHS,
  DEFAULT_CAPITAL_BY_PERMANENCE,
  DEPOSIT_RANGE,
  FLOOR_COUNT_RANGE,
  GENERAL_RENT_RANGE,
  STALL_SIZE_RANGE,
} from "../constants/range";
import {
  PaymentCycle,
  StallPermanenceType,
  StallPlacement,
  StallPropertyTypeValue,
} from "../constants/types";

const PERMANENCE_QUERY_KEYS = {
  permanent: ["sizeRange", "floorCountRange"],
  "semi-permanent": ["openingTime", "closingTime", "is24Hours"],
  temporary: [
    "eventOperatingDays",
    "attendanceRequirement",
    "cancellationPolicy",
    "registrationDeadline",
    "eventDurationDays",
  ],
} as const;

const LEASE_QUERY_KEYS = {
  permanent: ["paymentCycle", "startDate", "minLeasePeriod"],
  "semi-permanent": ["paymentCycle", "startDate", "minLeasePeriod"],
  temporary: [
    "eventOperatingDays",
    "attendanceRequirement",
    "cancellationPolicy",
  ],
} as const;

function removeIrrelevantPermanenceQuery(
  query: URLSearchParams,
  permanenceType: StallPermanenceType,
) {
  const relevantKeys = new Set<string>([
    ...PERMANENCE_QUERY_KEYS[permanenceType],
    ...LEASE_QUERY_KEYS[permanenceType],
  ]);

  Object.values(PERMANENCE_QUERY_KEYS)
    .flat()
    .forEach((key) => {
      if (!relevantKeys.has(key)) query.delete(key);
    });

  Object.values(LEASE_QUERY_KEYS)
    .flat()
    .forEach((key) => {
      if (!relevantKeys.has(key)) query.delete(key);
    });
}

export function getCleanBackendQuery(
  searchParams: URLSearchParams,
): Record<string, any> {
  const queryObj: Record<string, any> = {};

  searchParams.forEach((val, key) => {
    if (key === "landmarkEntries") {
      try {
        queryObj[key] = JSON.parse(val);
      } catch {
        queryObj[key] = [];
      }
    } else if (key === "propertyType" || key === "facilities") {
      queryObj[key] = val ? val.split(",") : [];
    } else if (key === "is24Hours") {
      queryObj[key] = val === "true";
    } else if (
      key === "rentRange" ||
      key === "depositRange" ||
      key === "sizeRange" ||
      key === "floorCountRange"
    ) {
      if (!queryObj[key]) queryObj[key] = [0, 0];
      // Jika dikirim sebagai string array/range terpisah
      const parts = val.split(",");
      if (parts.length === 2) {
        queryObj[key] = [Number(parts[0]), Number(parts[1])];
      }
    } else {
      queryObj[key] = val;
    }
  });

  return queryObj;
}

function getBudgetApplied(searchParams: Pick<URLSearchParams, "get">) {
  return Boolean(
    searchParams.get("bepMonths") ||
    searchParams.get("capital") ||
    searchParams.get("paymentCycle") ||
    searchParams.get("rentRange") ||
    searchParams.get("depositRange"),
  );
}

function parseStallSearchParams(
  searchParams: Pick<URLSearchParams, "get">,
): Omit<StallSearchSchemaType, "page" | "limit"> {
  const permanenceType =
    (searchParams.get("permanenceType") as StallPermanenceType) || "permanent";

  const parseRange = (
    value: string | null,
    defaultValue: [number, number],
  ): [number, number] => {
    if (!value) return defaultValue;
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed) && parsed.length === 2) {
        return [Number(parsed[0]), Number(parsed[1])];
      }
    } catch {}
    return defaultValue;
  };

  return {
    location: searchParams.get("location") || "",
    permanenceType,
    landmarkEntries: searchParams.get("landmarkEntries")
      ? JSON.parse(searchParams.get("landmarkEntries")!)
      : [],
    propertyType: searchParams.get("propertyType")
      ? (searchParams
          .get("propertyType")!
          .split(",") as StallPropertyTypeValue[])
      : [],
    placement: (searchParams.get("placement") as StallPlacement) || "",
    businessType: searchParams.get("businessType") || "",
    facilities: searchParams.get("facilities")
      ? searchParams.get("facilities")!.split(",")
      : [],
    bepMonths: searchParams.get("bepMonths") || String(DEFAULT_BEP_MONTHS),
    capital: searchParams.get("capital")
      ? Number(searchParams.get("capital"))
      : DEFAULT_CAPITAL_BY_PERMANENCE[permanenceType],
    rentRange: parseRange(searchParams.get("rentRange"), [
      GENERAL_RENT_RANGE.min,
      GENERAL_RENT_RANGE.max,
    ]),
    depositRange: parseRange(searchParams.get("depositRange"), [
      DEPOSIT_RANGE.min,
      DEPOSIT_RANGE.max,
    ]),
    startDate:
      permanenceType !== "temporary" ? searchParams.get("startDate") || "" : "",
    minLeasePeriod:
      permanenceType !== "temporary"
        ? searchParams.get("minLeasePeriod") || ""
        : "",
    customLeaseMonths: searchParams.get("customLeaseMonths") || "",
    customStartDay: searchParams.get("customStartDay") || "",
    customBepMonths: searchParams.get("customBepMonths")
      ? Number(searchParams.get("customBepMonths"))
      : null,
    paymentCycle:
      permanenceType !== "temporary"
        ? (searchParams.get("paymentCycle") as PaymentCycle) || ""
        : "",
    eventOperatingDays:
      permanenceType === "temporary"
        ? searchParams.get("eventOperatingDays") || ""
        : "",
    attendanceRequirement:
      permanenceType === "temporary"
        ? searchParams.get("attendanceRequirement") || ""
        : "",
    cancellationPolicy:
      permanenceType === "temporary"
        ? searchParams.get("cancellationPolicy") || ""
        : "",
    sizeRange: parseRange(searchParams.get("sizeRange"), [
      STALL_SIZE_RANGE.min,
      STALL_SIZE_RANGE.max,
    ]),
    floorCountRange: parseRange(searchParams.get("floorCountRange"), [
      FLOOR_COUNT_RANGE.min,
      FLOOR_COUNT_RANGE.min,
    ]),
    openingTime:
      permanenceType === "semi-permanent"
        ? searchParams.get("openingTime") || "10:00"
        : "10:00",
    closingTime:
      permanenceType === "semi-permanent"
        ? searchParams.get("closingTime") || "22:00"
        : "22:00",
    is24Hours:
      permanenceType === "semi-permanent" &&
      searchParams.get("is24Hours") === "true",
    registrationDeadline: searchParams.get("registrationDeadline")
      ? Number(searchParams.get("registrationDeadline"))
      : null,
    eventDurationDays: searchParams.get("eventDurationDays")
      ? Number(searchParams.get("eventDurationDays"))
      : null,
    sortBy: searchParams.get("sortBy") || "recommended",
  };
}

export function useStallSearchQuery() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();
  const internalNavigationSearch = useRef<string | null>(null);
  const [budgetApplied, setBudgetApplied] = useState(() =>
    getBudgetApplied(searchParams),
  );
  const [params, setParams] = useState(() =>
    parseStallSearchParams(searchParams),
  );

  useEffect(() => {
    if (internalNavigationSearch.current === searchString) {
      internalNavigationSearch.current = null;
      return;
    }

    const nextSearchParams = new URLSearchParams(searchString);
    setParams(parseStallSearchParams(nextSearchParams));
    setBudgetApplied(getBudgetApplied(nextSearchParams));
  }, [searchString]);

  const setParamValues = useCallback(
    (newValues: Partial<Omit<StallSearchSchemaType, "page" | "limit">>) => {
      setParams((prev) => ({ ...prev, ...newValues }));
    },
    [],
  );

  const getExistingParams = useCallback(() => {
    return new URLSearchParams(window.location.search);
  }, []);

  const navigateSearch = useCallback(
    (mode: "hero" | "full", query: URLSearchParams, replace = false) => {
      const queryString = query.toString();
      const basePath = mode === "hero" ? "/stalls" : pathname;
      const href = queryString ? `${basePath}?${queryString}` : basePath;

      if (queryString !== searchString) {
        internalNavigationSearch.current = queryString;
      }

      if (replace) {
        router.replace(href, { scroll: false });
      } else {
        router.push(href, { scroll: false });
      }
    },
    [pathname, router, searchString],
  );

  const clearSearchParams = useCallback(
    (mode: "hero" | "full", keys?: string[]) => {
      const query = keys ? getExistingParams() : new URLSearchParams();
      keys?.forEach((key) => query.delete(key));
      if (!keys) {
        setParams(parseStallSearchParams(query));
        setBudgetApplied(false);
      }
      navigateSearch(mode, query, true);
    },
    [getExistingParams, navigateSearch],
  );

  const commitPermanenceChange = useCallback(
    (mode: "hero" | "full", permanenceType: StallPermanenceType) => {
      const query = getExistingParams();
      query.set("permanenceType", permanenceType);
      [
        "bepMonths",
        "capital",
        "paymentCycle",
        "rentRange",
        "depositRange",
        "propertyType",
        "placement",
      ].forEach((key) => query.delete(key));
      removeIrrelevantPermanenceQuery(query, permanenceType);

      navigateSearch(mode, query);
    },
    [getExistingParams, navigateSearch],
  );

  const commitPrimarySearch = useCallback(
    (
      mode: "hero" | "full",
      overrides: Partial<Omit<StallSearchSchemaType, "page" | "limit">> = {},
    ) => {
      const query = getExistingParams();
      const next = { ...params, ...overrides };

      if (next.location) query.set("location", next.location);
      else query.delete("location");

      if (next.permanenceType) query.set("permanenceType", next.permanenceType);
      else query.delete("permanenceType");

      if (next.businessType) query.set("businessType", next.businessType);
      else query.delete("businessType");

      if (next.sortBy && next.sortBy !== "recommended") {
        query.set("sortBy", next.sortBy);
      } else {
        query.delete("sortBy");
      }

      navigateSearch(mode, query);
    },
    [params, getExistingParams, navigateSearch],
  );

  const commitPresetSearch = useCallback(
    (
      mode: "hero" | "full",
      overrides: Partial<Omit<StallSearchSchemaType, "page" | "limit">>,
    ) => {
      setBudgetApplied(true);
      const next = { ...params, ...overrides };
      const query = getExistingParams();

      if (next.businessType) query.set("businessType", next.businessType);
      else query.delete("businessType");
      if (next.propertyType.length)
        query.set("propertyType", next.propertyType.join(","));
      else query.delete("propertyType");
      if (next.placement) query.set("placement", next.placement);
      else query.delete("placement");
      if (next.facilities.length)
        query.set("facilities", next.facilities.join(","));
      else query.delete("facilities");

      const validLandmarks = next.landmarkEntries.filter(
        (entry) => entry.landmark,
      );
      if (validLandmarks.length)
        query.set("landmarkEntries", JSON.stringify(validLandmarks));
      else query.delete("landmarkEntries");

      if (next.permanenceType === "permanent") {
        if (
          next.sizeRange[0] > STALL_SIZE_RANGE.min ||
          next.sizeRange[1] < STALL_SIZE_RANGE.max
        ) {
          query.set("sizeRange", JSON.stringify(next.sizeRange));
        } else {
          query.delete("sizeRange");
        }
        if (
          next.floorCountRange[0] > FLOOR_COUNT_RANGE.min ||
          next.floorCountRange[1] < FLOOR_COUNT_RANGE.max
        ) {
          query.set("floorCountRange", JSON.stringify(next.floorCountRange));
        } else {
          query.delete("floorCountRange");
        }
      }
      if (next.permanenceType === "semi-permanent") {
        if (next.is24Hours) query.set("is24Hours", "true");
        else query.delete("is24Hours");
        query.set("openingTime", next.openingTime);
        query.set("closingTime", next.closingTime);
      }
      if (next.permanenceType === "temporary") {
        if (next.registrationDeadline !== null)
          query.set("registrationDeadline", String(next.registrationDeadline));
        else query.delete("registrationDeadline");
        if (next.eventDurationDays !== null)
          query.set("eventDurationDays", String(next.eventDurationDays));
        else query.delete("eventDurationDays");
      }

      if (next.bepMonths && next.bepMonths !== String(DEFAULT_BEP_MONTHS)) {
        query.set("bepMonths", next.bepMonths);
      } else query.delete("bepMonths");
      if (next.capital > 0) query.set("capital", String(next.capital));
      else query.delete("capital");

      if (
        next.rentRange[0] > GENERAL_RENT_RANGE.min ||
        next.rentRange[1] < GENERAL_RENT_RANGE.max
      ) {
        query.set("rentRange", JSON.stringify(next.rentRange));
      } else {
        query.delete("rentRange");
      }
      if (
        next.depositRange[0] > DEPOSIT_RANGE.min ||
        next.depositRange[1] < DEPOSIT_RANGE.max
      ) {
        query.set("depositRange", JSON.stringify(next.depositRange));
      } else {
        query.delete("depositRange");
      }

      navigateSearch(mode, query);
    },
    [params, getExistingParams, navigateSearch],
  );

  const commitLandmarksSearch = useCallback(
    (mode: "hero" | "full") => {
      const query = getExistingParams();

      if (params.landmarkEntries?.length) {
        const validEntries = params.landmarkEntries
          .filter((e) => e.landmark)
          .map(({ landmark, radius }) => ({ landmark, radius }));

        if (validEntries.length > 0) {
          query.set("landmarkEntries", JSON.stringify(validEntries));
        } else {
          query.delete("landmarkEntries");
        }
      } else {
        query.delete("landmarkEntries");
      }

      navigateSearch(mode, query);
    },
    [params.landmarkEntries, getExistingParams, navigateSearch],
  );

  const commitSpaceDetailsSearch = useCallback(
    (mode: "hero" | "full") => {
      const query = getExistingParams();

      if (params.placement) query.set("placement", params.placement);
      else query.delete("placement");

      if (params.permanenceType === "permanent") {
        if (
          params.sizeRange &&
          (params.sizeRange[0] > STALL_SIZE_RANGE.min ||
            params.sizeRange[1] < STALL_SIZE_RANGE.max)
        ) {
          query.set("sizeRange", JSON.stringify(params.sizeRange));
        } else {
          query.delete("sizeRange");
        }

        if (
          params.floorCountRange &&
          (params.floorCountRange[0] > FLOOR_COUNT_RANGE.min ||
            params.floorCountRange[1] < FLOOR_COUNT_RANGE.max)
        ) {
          query.set("floorCountRange", JSON.stringify(params.floorCountRange));
        } else {
          query.delete("floorCountRange");
        }
      }

      if (params.permanenceType === "semi-permanent") {
        if (params.is24Hours) query.set("is24Hours", "true");
        else query.delete("is24Hours");
        query.set("openingTime", params.openingTime);
        query.set("closingTime", params.closingTime);
      }

      if (params.permanenceType === "temporary") {
        if (params.registrationDeadline !== null) {
          query.set(
            "registrationDeadline",
            String(params.registrationDeadline),
          );
        } else {
          query.delete("registrationDeadline");
        }
        if (params.eventDurationDays !== null) {
          query.set("eventDurationDays", String(params.eventDurationDays));
        } else {
          query.delete("eventDurationDays");
        }
      }

      navigateSearch(mode, query);
    },
    [params, getExistingParams, navigateSearch],
  );

  const commitPropertyTypeSearch = useCallback(
    (mode: "hero" | "full") => {
      const query = getExistingParams();

      if (params.propertyType.length) {
        query.set("propertyType", params.propertyType.join(","));
      } else {
        query.delete("propertyType");
      }

      navigateSearch(mode, query);
    },
    [params.propertyType, getExistingParams, navigateSearch],
  );

  const commitBudgetSearch = useCallback(
    (mode: "hero" | "full") => {
      setBudgetApplied(true);
      const query = getExistingParams();

      if (params.bepMonths && params.bepMonths !== String(DEFAULT_BEP_MONTHS)) {
        query.set("bepMonths", params.bepMonths);
      } else {
        query.delete("bepMonths");
      }

      if (params.capital && params.capital > 0) {
        query.set("capital", String(params.capital));
      } else {
        query.delete("capital");
      }

      if (
        params.rentRange &&
        (params.rentRange[0] > GENERAL_RENT_RANGE.min ||
          params.rentRange[1] < GENERAL_RENT_RANGE.max)
      ) {
        query.set("rentRange", JSON.stringify(params.rentRange));
      } else {
        query.delete("rentRange");
      }

      if (
        params.depositRange &&
        (params.depositRange[0] > DEPOSIT_RANGE.min ||
          params.depositRange[1] < DEPOSIT_RANGE.max)
      ) {
        query.set("depositRange", JSON.stringify(params.depositRange));
      } else {
        query.delete("depositRange");
      }

      navigateSearch(mode, query);
    },
    [
      params.bepMonths,
      params.capital,
      params.rentRange,
      params.depositRange,
      navigateSearch,
      getExistingParams,
    ],
  );

  const clearBudgetApplied = useCallback(() => {
    setBudgetApplied(false);
  }, []);

  const clearBudgetSearch = useCallback(
    (mode: "hero" | "full") => {
      setBudgetApplied(false);
      const query = getExistingParams();
      [
        "bepMonths",
        "capital",
        "paymentCycle",
        "rentRange",
        "depositRange",
      ].forEach((key) => query.delete(key));

      navigateSearch(mode, query);
    },
    [getExistingParams, navigateSearch],
  );

  const commitLeaseTermsSearch = useCallback(
    (mode: "hero" | "full") => {
      const query = getExistingParams();
      removeIrrelevantPermanenceQuery(query, params.permanenceType);

      if (params.permanenceType !== "temporary") {
        if (params.paymentCycle) query.set("paymentCycle", params.paymentCycle);
        else query.delete("paymentCycle");

        if (params.startDate) query.set("startDate", params.startDate);
        else query.delete("startDate");

        if (params.minLeasePeriod && params.minLeasePeriod !== "custom")
          query.set("minLeasePeriod", params.minLeasePeriod);
        else query.delete("minLeasePeriod");
      }

      if (params.permanenceType === "temporary") {
        if (params.eventOperatingDays)
          query.set("eventOperatingDays", params.eventOperatingDays);
        else query.delete("eventOperatingDays");

        if (params.attendanceRequirement)
          query.set("attendanceRequirement", params.attendanceRequirement);
        else query.delete("attendanceRequirement");

        if (params.cancellationPolicy)
          query.set("cancellationPolicy", params.cancellationPolicy);
        else query.delete("cancellationPolicy");
      }

      navigateSearch(mode, query);
    },
    [params, getExistingParams, navigateSearch],
  );

  const commitFacilitiesSearch = useCallback(
    (mode: "hero" | "full") => {
      const query = getExistingParams();

      if (params.facilities.length) {
        query.set("facilities", params.facilities.join(","));
      } else {
        query.delete("facilities");
      }

      navigateSearch(mode, query);
    },
    [params.facilities, getExistingParams, navigateSearch],
  );

  return {
    params,
    setParamValues,
    commitPrimarySearch,
    commitPermanenceChange,
    commitPresetSearch,
    budgetApplied,
    clearBudgetApplied,
    clearBudgetSearch,
    clearSearchParams,
    commitLandmarksSearch,
    commitSpaceDetailsSearch,
    commitPropertyTypeSearch,
    commitBudgetSearch,
    commitLeaseTermsSearch,
    commitFacilitiesSearch,
  };
}
