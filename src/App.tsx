import { Routes, Route } from 'react-router-dom';

function Placeholder({ title }: { title: string }) {
  return (
    <div style={{ padding: 'var(--space-xl)' }}>
      <h1>{title}</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--space-sm)' }}>
        Coming soon...
      </p>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-layout">
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Placeholder title="Summary" />} />
          <Route path="/config" element={<Placeholder title="Config" />} />
          <Route path="/admin" element={<Placeholder title="Admin" />} />
          <Route path="/decisions" element={<Placeholder title="Decisions" />} />
          <Route path="/archive" element={<Placeholder title="Archive" />} />
        </Routes>
      </main>
    </div>
  );
}
