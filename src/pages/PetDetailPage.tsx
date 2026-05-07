import { Link, useParams } from 'react-router-dom'
import { useSelection } from '../context/SelectionContext'
import type { PetDetailPageProps } from '../types'
import { Button, Card, CardBody, Muted, PetTitleLink, Thumb } from '../styles/PetDetailPage.styles'

export function PetDetailPage({ pets }: PetDetailPageProps) {
  const { petId } = useParams()
  const pet = pets.find((item) => item.id === petId)
  const { isSelected, toggleSelection } = useSelection()

  if (!pet) {
    return (
      <Card>
        <CardBody>
          <h2>Pet Not Found</h2>
          <Muted>That pet may no longer exist. Try going back to the gallery.</Muted>
          <PetTitleLink to="/">Back to gallery</PetTitleLink>
        </CardBody>
      </Card>
    )
  }

  return (
    <Card>
      <Thumb src={pet.url} alt={pet.title} />
      <CardBody>
        <h2>{pet.title}</h2>
        <Muted>{pet.description}</Muted>
        <Muted>Created: {new Date(pet.created).toLocaleString()}</Muted>
        <label>
          <input
            type="checkbox"
            checked={isSelected(pet.id)}
            onChange={() => toggleSelection(pet.id)}
          />{' '}
          Selected for download
        </label>
        <Button as={Link} to="/">
          Back to gallery
        </Button>
      </CardBody>
    </Card>
  )
}
