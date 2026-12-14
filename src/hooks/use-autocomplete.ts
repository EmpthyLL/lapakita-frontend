/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { PaginatedResponse } from "@/lib/data/schema/base";
import * as React from "react";
import { useDebounce } from "./use-debounce";
import { useInfiniteSearch } from "./use-infinite-search";

export interface AutocompleteAsyncConfig<
  TData,
  TQuery extends Record<string, any> = Record<string, any>,
> {
  queryFn: (params: TQuery) => Promise<PaginatedResponse<TData>>;
  queryKey: readonly any[];
  params?: TQuery;
  searchKey?: keyof TQuery;
  initialLimit?: number;
  loadMode?: "infinite" | "none";
}

export interface UseAutocompleteParams<
  TData,
  TQuery extends Record<string, any> = Record<string, any>,
> {
  value: string | number | (string | number)[] | null;
  onSelect: (value: string | number, option?: TData) => void;
  options?: TData[];
  asyncConfig?: AutocompleteAsyncConfig<TData, TQuery>;
  valueKey?: keyof TData;
  labelKey?: keyof TData;
  searchKey?: keyof TData;
  groupKey?: keyof TData;
  groupOrder?: string[];
  defaultSelectedOptions?: TData | TData[];
  selectionMode?: "single" | "multiple";
  debounceDelay?: number;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function useAutocomplete<
  TData extends Record<string, any>,
  TQuery extends Record<string, any> = Record<string, any>,
>({
  value,
  onSelect,
  options: staticOptions = [],
  asyncConfig,
  valueKey = "value" as keyof TData,
  labelKey = "label" as keyof TData,
  searchKey,
  groupKey,
  groupOrder,
  defaultSelectedOptions,
  selectionMode = "single",
  debounceDelay = 300,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
}: UseAutocompleteParams<TData, TQuery>) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  const commandListRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const commandInputRef = React.useRef<HTMLInputElement>(null);
  const selectedItemRef = React.useRef<HTMLDivElement>(null);

  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = controlledOnOpenChange ?? setInternalOpen;

  const debouncedSearch = useDebounce(search, debounceDelay);

  const infiniteQuery = useInfiniteSearch<TData, TQuery, TData>({
    queryKey: [...(asyncConfig?.queryKey ?? [])],
    queryFn:
      asyncConfig?.queryFn ??
      (async () => {
        throw new Error("Async query is not configured.");
      }),
    search: debouncedSearch,
    searchKey: asyncConfig?.searchKey ?? ("search" as keyof TQuery),
    enabled: Boolean(asyncConfig),
    params: asyncConfig?.params,
    initialLimit: asyncConfig?.initialLimit ?? 10,
    loadMode: asyncConfig?.loadMode,
    selected_id:
      value !== null && value !== "" ? value : undefined,
  });

  const options: TData[] = asyncConfig
    ? (infiniteQuery.data as TData[])
    : staticOptions;
  const isLoading = asyncConfig ? infiniteQuery.isLoading : false;
  const isFetchingNext = asyncConfig ? infiniteQuery.isFetchingNextPage : false;
  const isFetchingPrev = asyncConfig
    ? infiniteQuery.isFetchingPreviousPage
    : false;
  const hasNext = asyncConfig ? infiniteQuery.hasNextPage : false;
  const hasPrev = asyncConfig ? infiniteQuery.hasPreviousPage : false;

  const selectedOptions = React.useMemo(() => {
    if (!Array.isArray(value)) return [];

    const optionsByValue = new Map<string, TData>();
    options.forEach((option) => {
      optionsByValue.set(String(option[valueKey]), option);
    });
    const defaults = Array.isArray(defaultSelectedOptions)
      ? defaultSelectedOptions
      : defaultSelectedOptions
        ? [defaultSelectedOptions]
        : [];
    defaults.forEach((option) => {
      const key = String(option[valueKey]);
      if (!optionsByValue.has(key)) optionsByValue.set(key, option);
    });

    return value
      .map((selectedValue) => optionsByValue.get(String(selectedValue)))
      .filter((option): option is TData => option !== undefined);
  }, [options, value, valueKey, defaultSelectedOptions]);

  const selectedOption = Array.isArray(value)
    ? undefined
    : (options.find((option) => String(option[valueKey]) === String(value)) ??
      (defaultSelectedOptions &&
      !Array.isArray(defaultSelectedOptions) &&
      value !== null &&
      String(defaultSelectedOptions[valueKey]) === String(value)
        ? defaultSelectedOptions
        : undefined));

  const filteredOptions = React.useMemo<TData[]>(() => {
    if (asyncConfig || !search) return options;
    const filterKey = searchKey ?? labelKey;
    return options.filter((option) =>
      String(option[filterKey]).toLowerCase().includes(search.toLowerCase()),
    );
  }, [options, search, labelKey, searchKey, asyncConfig]);

  const groupedOptions = React.useMemo(() => {
    if (!groupKey) return null;
    type OptionSection = {
      label: string;
      options: TData[];
      firstIndex: number;
    };

    const sections: OptionSection[] = [];
    const groups = new Map<string, OptionSection>();

    filteredOptions.forEach((option, index) => {
      const rawGroup = option[groupKey];
      const groupLabel = rawGroup == null ? "" : String(rawGroup).trim();
      if (!groupLabel) {
        sections.push({ label: "", options: [option], firstIndex: index });
        return;
      }

      let section = groups.get(groupLabel);
      if (!section) {
        section = { label: groupLabel, options: [], firstIndex: index };
        groups.set(groupLabel, section);
        sections.push(section);
      }
      section.options.push(option);
    });

    const groupOrderIndex = new Map(
      (groupOrder ?? []).map((group, index) => [
        group.toLocaleLowerCase(),
        index,
      ]),
    );

    const orderedGroups = Array.from(groups.values()).sort((a, b) => {
      const orderA = groupOrderIndex.get(a.label.toLocaleLowerCase());
      const orderB = groupOrderIndex.get(b.label.toLocaleLowerCase());
      if (orderA !== undefined || orderB !== undefined) {
        if (orderA === undefined) return 1;
        if (orderB === undefined) return -1;
        if (orderA !== orderB) return orderA - orderB;
      }
      return a.firstIndex - b.firstIndex;
    });

    let groupIndex = 0;
    return sections.map((section) => {
      if (!section.label) {
        return [section.label, section.options] as [string, TData[]];
      }

      const orderedGroup = orderedGroups[groupIndex++];
      return [orderedGroup.label, orderedGroup.options] as [string, TData[]];
    });
  }, [filteredOptions, groupKey, groupOrder]);

  const handleClearSearch = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSearch("");
    inputRef.current?.focus();
  };

  const handleClearValue = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect("");
  };

  const handleInputClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setOpen(!open);
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setOpen(!open);
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) setOpen(true);
      forwardKeyToCommand(e.key, e.code);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      e.preventDefault();
      forwardKeyToCommand("Enter", "Enter");
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter") {
      e.preventDefault();
      if (!open) setOpen(true);
      forwardKeyToCommand(e.key, e.code);
    }
    if (e.key === " ") {
      e.stopPropagation();
    }
  };

  function forwardKeyToCommand(key: string, code: string) {
    commandInputRef.current?.dispatchEvent(
      new KeyboardEvent("keydown", {
        key,
        code,
        bubbles: true,
        cancelable: true,
      }),
    );
  }

  function selectOption(rawValue: string) {
    const selected = options.find(
      (o) => String(o[valueKey]).toLowerCase() === rawValue.toLowerCase(),
    );
    if (selected) onSelect(selected[valueKey] as string | number, selected);
    if (selectionMode !== "multiple") setOpen(false);
  }

  React.useEffect(() => {
    if (!open) {
      setSearch("");
    } else {
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  return {
    open,
    setOpen,
    search,
    setSearch,
    selectedOption,
    selectedOptions,
    filteredOptions,
    groupedOptions,
    isLoading,
    isFetchingNext,
    isFetchingPrev,
    hasNext,
    hasPrev,
    fetchNext: asyncConfig ? infiniteQuery.fetchNextPage : undefined,
    fetchPrev: asyncConfig ? infiniteQuery.fetchPreviousPage : undefined,
    refs: { commandListRef, inputRef, commandInputRef, selectedItemRef },
    handlers: {
      handleClearSearch,
      handleClearValue,
      handleInputClick,
      handleTriggerKeyDown,
      handleInputKeyDown,
      selectOption,
    },
  };
}
