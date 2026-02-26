import { Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { UserProvider } from './hooks/useCurrentUser';
import { PageHeader } from './components/PageHeader';
import { tokens } from './design-system';
import { SummaryPage } from './pages/SummaryPage';
import { WorkstreamConfigPage } from './pages/WorkstreamConfigPage';

function Placeholder({ title, description }: { title: string; description?: string }) {
  return (
    <div>
      <PageHeader title={title} description={description} />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: tokens.space.xxxl,
          color: tokens.color.textTertiary,
          fontSize: tokens.fontSize.sm,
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
            <Route path="/admin" element={<Placeholder title="Admin" description="Program configuration" />} />
            <Route path="/decisions" element={<Placeholder title="Decisions" description="Decision log and tracking" />} />
            <Route path="/archive" element={<Placeholder title="Archive" description="Published program updates" />} />
          </Routes>
        </main>
      </div>
    </UserProvider>
  );
}
