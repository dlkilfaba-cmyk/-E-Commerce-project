import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="page">
      <h2>404</h2>
      <p>Page not found.</p>
      <p>
        Go back to <Link to="/">Home</Link>.
      </p>
    </section>
  )
}

export default NotFoundPage
