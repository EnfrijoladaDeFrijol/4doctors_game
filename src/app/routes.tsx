import { createBrowserRouter } from 'react-router';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { PlayPage } from './pages/PlayPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { StatsPage } from './pages/StatsPage';
import { CaseDetailPage } from './pages/CaseDetailPage';
import { RoleSelectionPage } from './pages/RoleSelectionPage';
import { ScanQRPage } from './pages/ScanQRPage';
import { CreateEventPage } from './pages/CreateEventPage';
import { EventQRPage } from './pages/EventQRPage';
import { LobbyPage } from './pages/LobbyPage';
import { LiveGamePage } from './pages/LiveGamePage';
import { ResultsPage } from './pages/ResultsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'play',
        element: <PlayPage />,
      },
      {
        path: 'play/case/:caseId',
        element: <CaseDetailPage />,
      },
      {
        path: 'play/daily',
        element: <CaseDetailPage />,
      },
      {
        path: 'play/category/:categoryId',
        element: <PlayPage />,
      },
      {
        path: 'favorites',
        element: <FavoritesPage />,
      },
      {
        path: 'stats',
        element: <StatsPage />,
      },
    ],
  },
  // Event Mode Routes (without MainLayout)
  {
    path: '/roles',
    element: <RoleSelectionPage />,
  },
  // Participant Flow
  {
    path: '/participant/scan-qr',
    element: <ScanQRPage />,
  },
  // Organizer Flow
  {
    path: '/organizer/create',
    element: <CreateEventPage />,
  },
  {
    path: '/organizer/event-qr',
    element: <EventQRPage />,
  },
  // Shared Event Routes
  {
    path: '/:role/lobby',
    element: <LobbyPage />,
  },
  {
    path: '/:role/game',
    element: <LiveGamePage />,
  },
  {
    path: '/:role/results',
    element: <ResultsPage />,
  },
]);