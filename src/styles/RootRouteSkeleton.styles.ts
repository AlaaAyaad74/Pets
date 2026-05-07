import styled, { keyframes } from "styled-components";

const pulse = keyframes`
  0% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.6;
  }
`;

export const Panel = styled.section`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1rem;
`;

export const SkeletonLine = styled.div<{ width?: string; height?: string }>`
  width: ${({ width = "100%" }) => width};
  height: ${({ height = "1rem" }) => height};
  border-radius: 8px;
  background: linear-gradient(90deg, #e5e7eb, #f3f4f6, #e5e7eb);
  animation: ${pulse} 1.4s ease-in-out infinite;
`;

export const SkeletonStack = styled.div`
  display: grid;
  gap: 0.75rem;
`;

export const SkeletonGrid = styled.section`
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;

  @media (min-width: 700px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const SkeletonCard = styled.article`
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 0.75rem;
  display: grid;
  gap: 0.65rem;
`;
