import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const Panel = styled.section`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1rem;
`

export const Controls = styled(Panel)`
  display: grid;
  gap: 0.75rem;
`

export const MobileControlsToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.65rem 0.8rem;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: #f8fafc;
  color: #111827;
  font-weight: 600;
  cursor: pointer;

  @media (min-width: 700px) {
    display: none;
  }
`

export const BurgerIcon = styled.span<{ $open: boolean }>`
  position: relative;
  width: 18px;
  height: 14px;
  flex-shrink: 0;

  &::before,
  &::after,
  span {
    position: absolute;
    left: 0;
    width: 100%;
    height: 2px;
    border-radius: 999px;
    background: #334155;
    transition: transform 0.2s ease, opacity 0.2s ease, top 0.2s ease;
    content: '';
  }

  &::before {
    top: ${({ $open }) => ($open ? '6px' : '0')};
    transform: ${({ $open }) => ($open ? 'rotate(45deg)' : 'none')};
  }

  span {
    top: 6px;
    opacity: ${({ $open }) => ($open ? 0 : 1)};
  }

  &::after {
    top: ${({ $open }) => ($open ? '6px' : '12px')};
    transform: ${({ $open }) => ($open ? 'rotate(-45deg)' : 'none')};
  }
`

export const ControlsDropdown = styled.div<{ $open: boolean }>`
  display: grid;
  gap: 0.75rem;

  @media (max-width: 699px) {
    display: ${({ $open }) => ($open ? 'grid' : 'none')};
    border-top: 1px solid #e2e8f0;
    padding-top: 0.75rem;
  }
`

export const ControlRow = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  align-items: center;
`

export const Input = styled.input`
  width: 100%;
  padding: 0.6rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
`

export const Select = styled.select`
  min-height: 2.35rem;
  padding: 0.55rem 2.2rem 0.55rem 0.8rem;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: #ffffff;
  color: #111827;
  appearance: none;
  -webkit-appearance: none;
  background-image:
    linear-gradient(45deg, transparent 50%, #6b7280 50%),
    linear-gradient(135deg, #6b7280 50%, transparent 50%);
  background-position:
    calc(100% - 14px) calc(50% + 1px),
    calc(100% - 9px) calc(50% + 1px);
  background-size:
    5px 5px,
    5px 5px;
  background-repeat: no-repeat;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    border-color: #94a3b8;
  }

  &:focus-visible {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.18);
  }
`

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

export const PrimaryButton = styled(Button)`
  background: #111827;
  color: #ffffff;
  border-color: #111827;
`

export const Grid = styled.section`
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;

  @media (min-width: 700px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`

export const Card = styled.article`
  background: #ffffff;
  border: 1px solid #dbe3ee;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: #bfdbfe;
    box-shadow: 0 16px 32px rgba(15, 23, 42, 0.1);
  }
`

export const Thumb = styled.img`
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-bottom: 1px solid #e5e7eb;
`

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.9rem;
`

export const PetTitleLink = styled(Link)`
  color: #0f172a;
  font-weight: 700;
  font-size: 1.02rem;
  line-height: 1.3;

  &:hover {
    color: #1d4ed8;
  }
`

export const Muted = styled.p`
  color: #64748b;
  margin: 0;
  font-size: 0.9rem;
`

export const PaginationBar = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.65rem;
`
