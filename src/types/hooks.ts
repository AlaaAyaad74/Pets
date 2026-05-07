import type { Pet } from './pet'

export type UsePetsDataResult = {
  pets: Pet[]
  loading: boolean
  error: string | null
  isEmpty: boolean
  refresh: () => Promise<void>
}
