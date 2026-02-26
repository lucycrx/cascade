import { Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { UserProvider } from './hooks/useCurrentUser';
import { PageHeader } from './components/PageHeader';
import { SummaryPage } from './pages/SummaryPage';
import WorkstreamConfigPage from './pages/WorkstreamConfigPage';
import AdminPage from './pages/AdminPage';
import DecisionsPage from './pages/DecisionsPage';

function Placeholder({ title, description }: { title: string; description?: string }) {
  return (
    <div>
      <PageHeader title={title} description={description} />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'var(--space-3xl)',
          color: 'var(--color-text-tertiary)',
          fontSize: 'var(--font-size-sm)',
        }}
      >
        Content coming soon...
      </div>
    </div>
  );
}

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
            <Route path="/archive" element={<Placeholder title="Archive" description="Published program updates" />} />
          </Routes>
        </main>
      </div>
    </UserProvider>
  );
}
