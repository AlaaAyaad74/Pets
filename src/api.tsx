import axios from "axios";
import type { ApiPet, Pet } from "./types";

const PETS_ENDPOINT = import.meta.env.VITE_PETS_ENDPOINT;

/**
 * Fetches the pets from the API.
 * @returns The pets.
 */
export async function fetchPets(): Promise<Pet[]> {
  const response = await axios.get<ApiPet[]>(PETS_ENDPOINT);
  return response.data.map((pet, index) => ({ ...pet, id: `${index}` }));
}

/**
 * Fetches the pet blob from the API.
 * @param url - The URL of the pet.
 * @returns The pet blob.
 */
export async function fetchPetBlob(url: string): Promise<Blob> {
  const response = await axios.get<Blob>(url, { responseType: "blob" });
  return response.data;
}

/**
 * Fetches the image content length from the API.
 * @param url - The URL of the image.
 * @returns The image content length.
 */
export async function fetchImageContentLength(
  url: string,
): Promise<number | null> {
  const response = await axios.head(url);
  const contentLength = response.headers["content-length"];
  const parsed = contentLength
    ? Number.parseInt(String(contentLength), 10)
    : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}
