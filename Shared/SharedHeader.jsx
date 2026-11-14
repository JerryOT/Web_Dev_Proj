const links = [
  { key: 'home', href: 'index.html', label: 'Home' },
  { key: 'browse', href: 'data_list.html', label: 'Browse Buildings' },
  { key: 'favorite', href: 'favorites.html', label: 'Favorited Buildings' },
];

export default function SiteHeader({ current }) {
  return (
    <header className="site-header">
      <a href="index.html" className="site-title">
        Historical Buildings
      </a>

      <nav className="site-nav" aria-label="Main">
        {links.map((link) => (
          <a
            key={link.key}
            href={link.href}
            aria-current={link.key === current ? 'page' : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
