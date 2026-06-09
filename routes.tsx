import type { RouteObject } from 'react-router-dom';
import HomePage from './pages/Home';
import ListPage from './pages/List';

// Keep these paths in sync with manifest.routes.basePath.
export const routes: RouteObject[] = [
  { path: '/custom-module', element: <HomePage /> },
  { path: '/custom-module/list', element: <ListPage /> },
];
