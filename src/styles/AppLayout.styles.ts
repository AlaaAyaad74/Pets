import { Link, NavLink } from "react-router-dom";
import styled from "styled-components";

export const Shell = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(8px);
  background: rgba(249, 250, 251, 0.8);
  border-bottom: 1px solid #d1d5db;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Brand = styled.div`
  font-weight: 700;
  letter-spacing: 0.02em;
`;

export const BrandLink = styled(Link)`
  color: #111827;
  font-weight: 700;
  letter-spacing: 0.02em;
`;

export const Nav = styled.nav`
  display: flex;
  gap: 0.75rem;
`;

export const StyledNavLink = styled(NavLink)`
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  color: #374151;
  transition: background 0.2s ease;

  &.active {
    background: #111827;
    color: #ffffff;
  }

  &:hover {
    background: #e5e7eb;
  }
`;

export const Main = styled.main`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
