import { useMemo, useState } from "react";
import { PAGE_SIZE } from "../constants";
import { useSelection } from "../context/SelectionContext";
import { downloadSelection, filterPetsByQuery, sortPets } from "../helpers";
import { useEstimatedSize } from "../hooks/useEstimatedSize";
import type { GalleryPageProps, SortOption } from "../types";
import { GalleryControls } from "./gallery/GalleryControls";
import { GalleryGrid } from "./gallery/GalleryGrid";
import { GalleryPagination } from "./gallery/GalleryPagination";

export function GalleryPage({ pets }: GalleryPageProps) {
  const [query, setQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("name-asc");
  const [page, setPage] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);
  const {
    clearSelection,
    isSelected,
    selectAll,
    selectedCount,
    selectedPets,
    toggleSelection,
  } = useSelection();
  const { formattedTotal } = useEstimatedSize(selectedPets);

  const filteredPets = useMemo(
    () => filterPetsByQuery(pets, query),
    [pets, query],
  );

  const sortedPets = useMemo(
    () => sortPets(filteredPets, sortOption),
    [filteredPets, sortOption],
  );

  const isAllSelected = pets.length > 0 && selectedCount === pets.length;

  const handleDownload = async () => {
    if (!selectedPets.length) {
      return;
    }
    setIsDownloading(true);
    try {
      await downloadSelection(selectedPets);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <>
      <GalleryControls
        query={query}
        onQueryChange={(value) => {
          setQuery(value);
          setPage(1);
        }}
        sortOption={sortOption}
        onSortOptionChange={setSortOption}
        onToggleSelectAll={isAllSelected ? clearSelection : selectAll}
        isAllSelected={isAllSelected}
        onDownload={() => void handleDownload()}
        selectedCount={selectedCount}
        formattedTotal={formattedTotal}
        isDownloading={isDownloading}
      />

      <GalleryGrid
        pets={sortedPets.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)}
        isSelected={isSelected}
        onToggleSelection={toggleSelection}
      />

      <GalleryPagination
        count={sortedPets.length}
        page={page}
        onPageChange={setPage}
      />
    </>
  );
}
