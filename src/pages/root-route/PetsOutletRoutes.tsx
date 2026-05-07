import { useOutletContext } from 'react-router-dom'
import type { PetsOutletContext } from '../../types'
import { GalleryPage } from '../GalleryPage'
import { PetDetailPage } from '../PetDetailPage'

function usePetsContext() {
  return useOutletContext<PetsOutletContext>()
}

export function GalleryRoute() {
  const { pets } = usePetsContext()
  return <GalleryPage pets={pets} />
}

export function DetailRoute() {
  const { pets } = usePetsContext()
  return <PetDetailPage pets={pets} />
}
