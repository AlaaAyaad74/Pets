import { Card, CardBody, Grid, Muted, PetTitleLink, Thumb } from '../../styles/GalleryPage.styles'
import type { GalleryGridProps } from '../../types'

export function GalleryGrid({ pets, isSelected, onToggleSelection }: GalleryGridProps) {
  return (
    <Grid>
      {pets.map((pet) => (
        <Card key={pet.id}>
          <Thumb src={pet.url} alt={pet.title} loading="lazy" />
          <CardBody>
            <label>
              <input
                type="checkbox"
                checked={isSelected(pet.id)}
                onChange={() => onToggleSelection(pet.id)}
              />{' '}
              Select
            </label>
            <PetTitleLink to={`/pets/${pet.id}`}>{pet.title}</PetTitleLink>
            <Muted>{pet.description}</Muted>
            <Muted>{new Date(pet.created).toLocaleString()}</Muted>
          </CardBody>
        </Card>
      ))}
    </Grid>
  )
}
