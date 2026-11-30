import { Outlet, ScrollRestoration } from 'react-router';

import SharedHeader from './SharedHeader';

export default function Layout() {
  return (
    <>
      <SharedHeader />
      <Outlet />
      <footer className="site-footer">
        <span>Historical Buildings Explorer</span>
        <a href="https://www.wikidata.org/" target="_blank" rel="noreferrer">
          Data from Wikidata
        </a>
      </footer>
      <ScrollRestoration />
    </>
  );
}
