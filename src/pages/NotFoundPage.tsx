import { Link } from 'react-router-dom'
import { Panel } from '../styles/NotFoundPage.styles'

export function NotFoundPage() {
  return (
    <Panel>
      <h1>404</h1>
      <p>The page you requested does not exist.</p>
      <p>
        <Link to="/">Go back to gallery</Link>
      </p>
    </Panel>
  )
}
