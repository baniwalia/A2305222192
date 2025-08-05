 import React from 'react';
import { useRoutes } from 'react-router-dom';
import ShortenerPage from './pages/ShortenerPage';
import StatisticsPage from './pages/StatisticsPage';
import RedirectHandler from './pages/RedirectHandler';

export default function App() {
  const routes = useRoutes([
    { path: '/', element: <ShortenerPage /> },
    { path: '/stats', element: <StatisticsPage /> },
    { path: '/:shortcode', element: <RedirectHandler /> },
  ]);

  return <>{routes}</>;
}
