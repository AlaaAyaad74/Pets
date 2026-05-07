import type { Pet, SortOption } from "./pet";

type WithPets<TExtra = object> = TExtra & {
  pets: Pet[];
};

export type AppLayoutProps = WithPets;

export type GalleryPageProps = WithPets;

export type PetDetailPageProps = WithPets;

export type PetsOutletContext = WithPets;

export type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};

export type RootRouteFallbackProps = {
  loading: boolean;
  error: string | null;
  isEmpty: boolean;
  onRetry: () => void;
};

export type GalleryControlsProps = {
  query: string;
  onQueryChange: (value: string) => void;
  sortOption: SortOption;
  onSortOptionChange: (value: SortOption) => void;
  onToggleSelectAll: () => void;
  isAllSelected: boolean;
  onDownload: () => void;
  selectedCount: number;
  formattedTotal: string;
  isDownloading: boolean;
};

export type GalleryGridProps = {
  pets: Pet[];
  isSelected: (id: string) => boolean;
  onToggleSelection: (id: string) => void;
};

export type GalleryPaginationProps = {
  count: number;
  page: number;
  onPageChange: (page: number) => void;
};
