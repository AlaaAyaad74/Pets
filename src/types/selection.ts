import type { ReactNode } from "react";
import type { Pet } from "./pet";

export type SelectionContextValue = {
  selectedIds: Set<string>;
  selectedCount: number;
  selectedPets: Pet[];
  isSelected: (id: string) => boolean;
  toggleSelection: (id: string) => void;
  selectAll: () => void;
  clearSelection: () => void;
};

export type SelectionProviderProps = {
  children: ReactNode;
  pets: Pet[];
};
