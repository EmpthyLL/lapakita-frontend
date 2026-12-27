/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { StallSearchSchemaType } from "@/lib/data/schema/stall/get_stall";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  DEPOSIT_RANGE,
  FLOOR_COUNT_RANGE,
  GENERAL_RENT_RANGE,
  STALL_SIZE_RANGE,
} from "../../../../lib/data/schema/stall/constants/range";
import {
  PaymentCycle,
  StallPermanenceType,
  StallPlacement,
  StallPropertyTypeValue,
} from "../../../../lib/data/schema/stall/constants/types";

const PERMANENCE_QUERY_KEYS = {
  permanent: ["sizeRange", "floorCountRange"],
  "semi-permanent": [
    "sizeRange",
    "operatingDaysCount",
    "operatingHoursCount",
    "is24Hours",
  ],
  temporary: [
    "operatingDaysCount",
    "operatingHoursCount",
    "is24Hours",
    "eventDurationDays",
  ],
} as const;

const LEASE_QUERY_KEYS = {
  permanent: ["startDate", "minLeasePeriod"],
  "semi-permanent": [
    "startDate",
    "minLeasePeriod",
    "operatingDays",
    "openingTime",
    "closingTime",
  ],
  temporary: [
    "operatingDays",
    "openingTime",
    "closingTime",
    "registrationDeadline",
    "minDaysBeforeEvent",
  ],
} as const;

const LEGACY_SEARCH_KEYS = [
  "bepMonths",
  "capital",
  "eventOperatingDays",
  "attendanceRequirement",
  "cancellationPolicy",
  "customLeaseMonths",
  "customStartDay",
  "customBepMonths",
];

type SearchParams = Required<
  Omit<StallSearchSchemaType, "page" | "limit" | "selected_id">
>;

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

  LEGACY_SEARCH_KEYS.forEach((key) => query.delete(key));
}

function syncSpaceParams(
  query: URLSearchParams,
  params: SearchParams,
) {
  [
    "placement",
    "sizeRange",
    "floorCountRange",
    "operatingDaysCount",
    "operatingHoursCount",
    "is24Hours",
    "eventDurationDays",
  ].forEach((key) => query.delete(key));

  if (params.placement) query.set("placement", params.placement);

  if (
    params.permanenceType === "permanent" ||
    params.permanenceType === "semi-permanent"
  ) {
    if (
      params.sizeRange[0] > STALL_SIZE_RANGE.min ||
      params.sizeRange[1] < STALL_SIZE_RANGE.max
    ) {
      query.set("sizeRange", JSON.stringify(params.sizeRange));
    }
  }

  if (params.permanenceType === "permanent") {
    if (
      params.floorCountRange[0] > FLOOR_COUNT_RANGE.min ||
      params.floorCountRange[1] < FLOOR_COUNT_RANGE.max
    ) {
      query.set("floorCountRange", JSON.stringify(params.floorCountRange));
    }
    return;
  }

  if (params.operatingDaysCount !== null) {
    query.set("operatingDaysCount", String(params.operatingDaysCount));
  }
  if (params.operatingHoursCount !== null) {
    query.set("operatingHoursCount", String(params.operatingHoursCount));
  }
  if (params.is24Hours) {
    query.set("is24Hours", "true");
  }
  if (
    params.permanenceType === "temporary" &&
    params.eventDurationDays !== null
  ) {
    query.set("eventDurationDays", String(params.eventDurationDays));
  }
}

function syncLeaseParams(query: URLSearchParams, params: SearchParams) {
  [
    "startDate",
    "minLeasePeriod",
    "operatingDays",
    "openingTime",
    "closingTime",
    "registrationDeadline",
    "minDaysBeforeEvent",
  ].forEach((key) => query.delete(key));

  if (params.permanenceType !== "temporary") {
    if (params.startDate) query.set("startDate", params.startDate);
    if (params.minLeasePeriod) {
      query.set("minLeasePeriod", params.minLeasePeriod);
    }
  }

  if (params.permanenceType !== "permanent") {
    if (params.operatingDays.length) {
      query.set("operatingDays", params.operatingDays.join(","));
    }
    if (params.openingTime) query.set("openingTime", params.openingTime);
    if (params.closingTime) query.set("closingTime", params.closingTime);
  }

  if (params.permanenceType === "temporary") {
    if (params.registrationDeadline) {
      query.set("registrationDeadline", params.registrationDeadline);
    }
    if (params.minDaysBeforeEvent !== null) {
      query.set("minDaysBeforeEvent", String(params.minDaysBeforeEvent));
    }
  }
}

function syncPriceParams(query: URLSearchParams, params: SearchParams) {
  if (params.paymentCycle) query.set("paymentCycle", params.paymentCycle);
  else query.delete("paymentCycle");

  if (
    params.rentRange[0] > GENERAL_RENT_RANGE.min ||
    params.rentRange[1] < GENERAL_RENT_RANGE.max
  ) {
    query.set("rentRange", JSON.stringify(params.rentRange));
  } else {
    query.delete("rentRange");
  }

  if (
    params.depositRange[0] > DEPOSIT_RANGE.min ||
    params.depositRange[1] < DEPOSIT_RANGE.max
  ) {
    query.set("depositRange", JSON.stringify(params.depositRange));
  } else {
    query.delete("depositRange");
  }
}

export function getCleanBackendQuery(
  searchParams: URLSearchParams,
): Record<string, any> {
  const queryObj: Record<string, any> = {};

  searchParams.forEach((val, key) => {
    if (LEGACY_SEARCH_KEYS.includes(key)) {
      return;
    }

    if (key === "landmarkEntries") {
      try {
        queryObj[key] = JSON.parse(val);
      } catch {
        queryObj[key] = [];
      }
    } else if (
      key === "propertyType" ||
      key === "facilities" ||
      key === "operatingDays"
    ) {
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
      const parts = val.replace(/^\[|\]$/g, "").split(",");
      if (parts.length === 2) {
        queryObj[key] = [Number(parts[0]), Number(parts[1])];
      }
    } else if (
      key === "operatingDaysCount" ||
      key === "operatingHoursCount" ||
      key === "eventDurationDays" ||
      key === "minDaysBeforeEvent"
    ) {
      queryObj[key] = Number(val);
    } else {
      queryObj[key] = val;
    }
  });

  return queryObj;
}

function getBudgetApplied(searchParams: Pick<URLSearchParams, "get">) {
  return Boolean(
    searchParams.get("paymentCycle") ||
    searchParams.get("rentRange") ||
    searchParams.get("depositRange"),
  );
}

function parseStallSearchParams(
  searchParams: Pick<URLSearchParams, "get">,
): SearchParams {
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
    landmarkEntries: (() => {
      try {
        return searchParams.get("landmarkEntries")
          ? JSON.parse(searchParams.get("landmarkEntries")!)
          : [];
      } catch {
        return [];
      }
    })(),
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
    registrationDeadline: searchParams.get("registrationDeadline") || "",
    minDaysBeforeEvent: searchParams.get("minDaysBeforeEvent")
      ? Number(searchParams.get("minDaysBeforeEvent"))
      : null,
    paymentCycle: (searchParams.get("paymentCycle") as PaymentCycle) || "",
    sizeRange: parseRange(searchParams.get("sizeRange"), [
      STALL_SIZE_RANGE.min,
      STALL_SIZE_RANGE.max,
    ]),
    floorCountRange: parseRange(searchParams.get("floorCountRange"), [
      FLOOR_COUNT_RANGE.min,
      FLOOR_COUNT_RANGE.max,
    ]),
    operatingDays: searchParams.get("operatingDays")
      ? searchParams.get("operatingDays")!.split(",")
      : [],
    operatingDaysCount: searchParams.get("operatingDaysCount")
      ? Number(searchParams.get("operatingDaysCount"))
      : null,
    operatingHoursCount: searchParams.get("operatingHoursCount")
      ? Number(searchParams.get("operatingHoursCount"))
      : null,
    openingTime: searchParams.get("openingTime") || "",
    closingTime: searchParams.get("closingTime") || "",
    is24Hours: searchParams.get("is24Hours") === "true",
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
  const [params, setParams] = useState<SearchParams>(() =>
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
    (newValues: Partial<SearchParams>) => {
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
    (
      mode: "hero" | "full",
      permanenceType: StallPermanenceType,
      businessType: string,
    ) => {
      const query = getExistingParams();
      query.set("permanenceType", permanenceType);
      [
        "paymentCycle",
        "rentRange",
        "depositRange",
        "propertyType",
        "placement",
        "facilities",
        "startDate",
        "minLeasePeriod",
        ...Object.values(PERMANENCE_QUERY_KEYS).flat(),
        ...Object.values(LEASE_QUERY_KEYS).flat(),
      ].forEach((key) => query.delete(key));
      if (businessType) query.set("businessType", businessType);
      else query.delete("businessType");
      removeIrrelevantPermanenceQuery(query, permanenceType);

      navigateSearch(mode, query);
    },
    [getExistingParams, navigateSearch],
  );

  const commitPrimarySearch = useCallback(
    (
      mode: "hero" | "full",
      overrides: Partial<
        Omit<
          StallSearchSchemaType,
          | "page"
          | "limit"
          | "selected_id"
        >
      > = {},
    ) => {
      const query = getExistingParams();
      const next = { ...params, ...overrides };

      removeIrrelevantPermanenceQuery(query, next.permanenceType);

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

      if (next.propertyType.length) {
        query.set("propertyType", next.propertyType.join(","));
      } else {
        query.delete("propertyType");
      }
      if (next.facilities.length) {
        query.set("facilities", next.facilities.join(","));
      } else {
        query.delete("facilities");
      }

      syncSpaceParams(query, next);
      syncPriceParams(query, next);
      syncLeaseParams(query, next);

      navigateSearch(mode, query);
    },
    [params, getExistingParams, navigateSearch],
  );

  const commitPresetSearch = useCallback(
    (
      mode: "hero" | "full",
      overrides: Partial<
        Omit<
          StallSearchSchemaType,
          | "page"
          | "limit"
          | "selected_id"
        >
      >,
    ) => {
      const next = { ...params, ...overrides };
      const query = getExistingParams();
      removeIrrelevantPermanenceQuery(query, next.permanenceType);

      if (next.businessType) query.set("businessType", next.businessType);
      else query.delete("businessType");
      if (next.propertyType?.length)
        query.set("propertyType", next.propertyType.join(","));
      else query.delete("propertyType");
      if (next.facilities?.length)
        query.set("facilities", next.facilities.join(","));
      else query.delete("facilities");

      const validLandmarks = next.landmarkEntries?.filter(
        (entry) => entry.landmark,
      ) ?? [];
      if (validLandmarks.length > 0)
        query.set("landmarkEntries", JSON.stringify(validLandmarks));
      else query.delete("landmarkEntries");

      syncSpaceParams(query, { ...params, ...next } as SearchParams);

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
      removeIrrelevantPermanenceQuery(query, params.permanenceType);
      syncSpaceParams(query, params);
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
      syncPriceParams(query, params);
      navigateSearch(mode, query);
    },
    [params, navigateSearch, getExistingParams],
  );

  const clearBudgetApplied = useCallback(() => {
    setBudgetApplied(false);
  }, []);

  const clearBudgetSearch = useCallback(
    (mode: "hero" | "full") => {
      setBudgetApplied(false);
      const query = getExistingParams();
      [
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
      syncLeaseParams(query, params);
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
