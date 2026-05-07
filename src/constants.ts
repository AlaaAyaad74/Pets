import type { SortOption } from "./types";

export const PAGE_SIZE = 8;

export const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "name-asc", label: "Sort by Name A-Z" },
  { value: "name-desc", label: "Sort by Name Z-A" },
  { value: "date-newest", label: "Sort by Date (Newest First)" },
  { value: "date-oldest", label: "Sort by Date (Oldest First)" },
];
