import styled from 'styled-components'

export const Panel = styled.section`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1rem;
`

export const PrimaryButton = styled.button`
  border: 1px solid #111827;
  background: #111827;
  color: #ffffff;
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }
`
