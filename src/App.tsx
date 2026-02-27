import { Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { UserProvider } from './hooks/useCurrentUser';
import { AppDataProvider } from './hooks/useAppData';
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
              <Route path="/" element={<HomePage />} />
              <Route path="/activity" element={<ActivityPage />} />
              <Route path="/config" element={<WorkstreamConfigPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/decisions" element={<DecisionsPage />} />
              <Route path="/archive" element={<ArchivePage />} />
            </Routes>
          </main>
        </div>
      </AppDataProvider>
    </UserProvider>
  );
}
