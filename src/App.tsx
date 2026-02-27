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

function ProgramShell() {
  return (
    <AppDataProvider>
      <div className="app-layout">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Sidebar />
        <main id="main-content" className="app-main" role="main">
          <Routes>
            <Route index element={<HomePage />} />
            <Route path="activity" element={<ActivityPage />} />
            <Route path="config" element={<WorkstreamConfigPage />} />
            <Route path="admin" element={<AdminPage />} />
            <Route path="decisions" element={<DecisionsPage />} />
            <Route path="archive" element={<ArchivePage />} />
          </Routes>
        </main>
      </div>
    </AppDataProvider>
  );
}

export default function App() {
  return (
    <UserProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/program/atlas/*" element={<ProgramShell />} />
      </Routes>
    </UserProvider>
  );
}
