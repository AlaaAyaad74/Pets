import { useQuery } from '@tanstack/react-query'
import { fetchPets } from '../api'
import type { UsePetsDataResult } from '../types'

export function usePetsData(): UsePetsDataResult {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['pets'],
    queryFn: fetchPets,
  })

  const pets = data ?? []
  const errorMessage = error ? `Unable to load pets. ${error.message}` : null
  const isEmpty = !isLoading && !errorMessage && pets.length === 0

  return {
    pets,
    loading: isLoading,
    error: errorMessage,
    isEmpty,
    refresh: async () => {
      await refetch()
    },
  }
}
