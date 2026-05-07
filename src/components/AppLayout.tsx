import { Outlet } from 'react-router-dom'
import { BrandLink, Header, Main, Nav, Shell, StyledNavLink } from '../styles/AppLayout.styles'
import type { AppLayoutProps } from '../types'

export function AppLayout({ pets }: AppLayoutProps) {
  return (
    <Shell>
      <Header>
        <BrandLink to="/">Pet Explorer</BrandLink>
        <Nav>
          <StyledNavLink to="/">Gallery</StyledNavLink>
          <StyledNavLink to="/about">About Me</StyledNavLink>
        </Nav>
      </Header>
      <Main>
        <Outlet context={{ pets }} />
      </Main>
    </Shell>
  )
}
