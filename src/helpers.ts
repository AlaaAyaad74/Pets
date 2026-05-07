import { fetchImageContentLength, fetchPetBlob } from "./api";
import type { Pet, SortOption } from "./types";

const FALLBACK_BYTES_PER_IMAGE = 220_000;
const sizeCache = new Map<string, number>();

/**
 * Sorts the pets based on the sort option.
 * @param pets - The pets to sort.
 * @param sortOption - The sort option.
 * @returns The sorted pets.
 */
export function sortPets(pets: Pet[], sortOption: SortOption) {
  const sorted = [...pets];
  switch (sortOption) {
    case "name-asc":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "name-desc":
      return sorted.sort((a, b) => b.title.localeCompare(a.title));
    case "date-newest":
      return sorted.sort(
        (a, b) => Date.parse(b.created) - Date.parse(a.created),
      );
    case "date-oldest":
      return sorted.sort(
        (a, b) => Date.parse(a.created) - Date.parse(b.created),
      );
  }
}

/**
 * Filters the pets based on the query.
 * @param pets - The pets to filter.
 * @param query - The query to filter the pets.
 * @returns The filtered pets.
 */
export function filterPetsByQuery(pets: Pet[], query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return pets;
  }

  return pets.filter((pet) => {
    const searchable = `${pet.title} ${pet.description}`.toLowerCase();
    return searchable.includes(normalized);
  });
}

/**
 * Downloads the selection of pets.
 * @param pets - The pets to download.
 */
export async function downloadSelection(pets: Pet[]) {
  await Promise.all(
    pets.map(async (pet, index) => {
      const blob = await fetchPetBlob(pet.url);
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `${pet.title.replaceAll(/\s+/g, "-").toLowerCase()}-${index + 1}.jpg`;
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
    }),
  );
}

/**
 * Gets the size of the image.
 * @param url - The URL of the image.
 * @returns The size of the image.
 */
export async function getImageSize(url: string): Promise<number> {
  if (sizeCache.has(url)) {
    return sizeCache.get(url) ?? FALLBACK_BYTES_PER_IMAGE;
  }
  try {
    const contentLength = await fetchImageContentLength(url);
    const resolvedSize = contentLength ?? FALLBACK_BYTES_PER_IMAGE;
    sizeCache.set(url, resolvedSize);
    return resolvedSize;
  } catch {
    sizeCache.set(url, FALLBACK_BYTES_PER_IMAGE);
    return FALLBACK_BYTES_PER_IMAGE;
  }
}
