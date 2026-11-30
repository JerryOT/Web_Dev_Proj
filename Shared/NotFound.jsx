import { Link } from 'react-router';

export default function NotFound() {
  return (
    <main className="page">
      <title>Page not found | Historical Buildings Explorer</title>

      <section className="not-found">
        <p className="not-found-code">Page unavailable · 404</p>
        <h1 className="page-title">We couldn’t find that place.</h1>
        <p>The page may have moved or the address may be incorrect.</p>
        <Link className="button button-primary" to="/">Return to the explorer</Link>
      </section>
    </main>
  );
}
