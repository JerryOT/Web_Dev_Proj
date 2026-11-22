import { Link } from 'react-router';

export default function NotFound() {
  return (
    <main className="page">
      <title>Page not found | Historical Buildings Explorer</title>

      <h1 className="page-title">Page not found</h1>
      <p>
        That page doesn't exist. <Link to="/">Go back home</Link>.
      </p>
    </main>
  );
}
