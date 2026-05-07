import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const Button = styled.button`
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #111827;
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }
`

export const Card = styled.article`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`

export const Thumb = styled.img`
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
`

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.75rem;
`

export const PetTitleLink = styled(Link)`
  color: #111827;
  font-weight: 700;
`

export const Muted = styled.p`
  color: #6b7280;
  margin: 0;
  font-size: 0.92rem;
`
