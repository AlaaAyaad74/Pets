/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { SelectionContextValue, SelectionProviderProps } from "../types";

const SelectionContext = createContext<SelectionContextValue | null>(null);

export function SelectionProvider({ children, pets }: SelectionProviderProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  /**
   * Toggles the selection of a pet.
   * @param id - The ID of the pet.
   */
  const toggleSelection = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  /**
   * Selects all pets.
   */
  const selectAll = useCallback(() => {
    setSelectedIds(new Set(pets.map((pet) => pet.id)));
  }, [pets]);

  /**
   * Clears the selection of all pets.
   */
  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  /**
   * Gets the selected pets.
   */
  const selectedPets = useMemo(
    () => pets.filter((pet) => selectedIds.has(pet.id)),
    [pets, selectedIds],
  );

  /**
   * Gets the value of the selection context.
   */
  const value = useMemo<SelectionContextValue>(
    () => ({
      selectedIds,
      selectedCount: selectedIds.size,
      selectedPets,
      isSelected: (id: string) => selectedIds.has(id),
      toggleSelection,
      selectAll,
      clearSelection,
    }),
    [clearSelection, selectAll, selectedIds, selectedPets, toggleSelection],
  );

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  );
}

/**
 * Gets the selection context.
 */
export function useSelection() {
  const context = useContext(SelectionContext);
  if (!context) {
    throw new Error("useSelection must be used within SelectionProvider");
  }
  return context;
}
