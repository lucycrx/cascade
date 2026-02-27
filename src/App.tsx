import { Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { UserProvider } from './hooks/useCurrentUser';
import { AppDataProvider } from './hooks/useAppData';
import { LandingPage } from './pages/LandingPage';
import { HomePage } from './pages/HomePage';
import { ActivityPage } from './pages/ActivityPage';
import WorkstreamConfigPage from './pages/WorkstreamConfigPage';
import AdminPage from './pages/AdminPage';
import DecisionsPage from './pages/DecisionsPage';
import ArchivePage from './pages/ArchivePage';

export default function App() {
  return (
    <UserProvider>
      <AppDataProvider>
        <div className="app-layout">
          <a href="#main-content" className="skip-link">Skip to main content</a>
          <Sidebar />
          <main id="main-content" className="app-main" role="main">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/program/atlas" element={<HomePage />} />
              <Route path="/program/atlas/activity" element={<ActivityPage />} />
              <Route path="/program/atlas/config" element={<WorkstreamConfigPage />} />
              <Route path="/program/atlas/admin" element={<AdminPage />} />
              <Route path="/program/atlas/decisions" element={<DecisionsPage />} />
              <Route path="/program/atlas/archive" element={<ArchivePage />} />
            </Routes>
          </main>
        </div>
      </AppDataProvider>
    </UserProvider>
  );
}
