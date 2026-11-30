import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';

import './Shared/SharedStyle.css';

import Layout from './Shared/Layout';
import NotFound from './Shared/NotFound';
import HomePage from './HomePage/HomePage';
import Datalist from './Datalist/Datalist';
import DataDescription from './DataDescription/DataDescription';
import Favorites from './Favorites/Favorites';
import AuthPage from './Auth/AuthPage';
import AccountPage from './Account/AccountPage';
import { AuthProvider } from './Auth/AuthContext';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'buildings', element: <Datalist /> },
      { path: 'buildings/:id', element: <DataDescription /> },
      { path: 'favorites', element: <Favorites /> },
      { path: 'login', element: <AuthPage mode="login" /> },
      { path: 'register', element: <AuthPage mode="register" /> },
      { path: 'account', element: <AccountPage /> },
      {
        path: 'create-account',
        lazy: async () => ({
          Component: (await import('./Account/CreateAccount')).default,
        }),
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
);