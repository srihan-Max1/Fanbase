
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>

      <p>
        Looks like you've travelled to another dimension!
        This page doesn't exist.
      </p>

      <Link to="/" className="back-home">
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
