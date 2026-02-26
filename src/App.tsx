import { Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { UserProvider } from './hooks/useCurrentUser';
import { SummaryPage } from './pages/SummaryPage';
import WorkstreamConfigPage from './pages/WorkstreamConfigPage';
import AdminPage from './pages/AdminPage';
import DecisionsPage from './pages/DecisionsPage';
import ArchivePage from './pages/ArchivePage';

export default function App() {
  return (
    <UserProvider>
      <div className="app-layout">
        <Sidebar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<SummaryPage />} />
            <Route path="/config" element={<WorkstreamConfigPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/decisions" element={<DecisionsPage />} />
            <Route path="/archive" element={<ArchivePage />} />
          </Routes>
        </main>
      </div>
    </UserProvider>
  );
}
