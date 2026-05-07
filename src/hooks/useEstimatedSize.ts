import { useEffect, useMemo, useState } from 'react'
import { getImageSize } from '../helpers'
import type { Pet } from '../types'

export function useEstimatedSize(selectedPets: Pet[]) {
  const [totalBytes, setTotalBytes] = useState(0)

  useEffect(() => {
    let canceled = false

    async function calculateTotal() {
      if (selectedPets.length === 0) {
        setTotalBytes(0)
        return
      }

      const sizes = await Promise.all(selectedPets.map((pet) => getImageSize(pet.url)))
      if (!canceled) {
        setTotalBytes(sizes.reduce((acc, current) => acc + current, 0))
      }
    }

    void calculateTotal()

    return () => {
      canceled = true
    }
  }, [selectedPets])

  return useMemo(() => ({
    totalBytes,
    formattedTotal: `${(totalBytes / (1024 * 1024)).toFixed(2)} MB`,
  }), [totalBytes])
}
