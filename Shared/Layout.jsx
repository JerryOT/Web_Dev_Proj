import { Outlet, ScrollRestoration } from 'react-router';

import SharedHeader from './SharedHeader';

export default function Layout() {
  return (
    <>
      <SharedHeader />
      <Outlet />
      <ScrollRestoration />
    </>
  );
}
