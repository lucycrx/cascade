import { useState, useMemo } from 'react';
import { Plus, ChevronDown, ChevronRight } from 'lucide-react';
import { Button, Modal, Input, Select, Stack, Badge, Avatar } from '../design-system';
import { PageHeader } from '../components/PageHeader';
import { FilterBar } from '../components/FilterBar';
import { DecisionStatusBadge } from '../components/DecisionStatusBadge';
import { CommentThread } from '../components/CommentThread';
import { TimeAgo } from '../components/TimeAgo';
import { workstreams } from '../data/mockData';
import { Decision, DecisionStatus } from '../types';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useAppData } from '../hooks/useAppData';

export default function DecisionsPage() {
  const { currentUser } = useCurrentUser();
  const { decisions, addDecision, addDecisionComment } = useAppData();
  const [search, setSearch] = useState('');
  const [workstreamFilter, setWorkstreamFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showLogForm, setShowLogForm] = useState(false);

  const statusOptions = [
    { value: '', label: 'All statuses' },
    { value: 'proposed', label: 'Proposed' },
    { value: 'discussing', label: 'Discussing' },
    { value: 'decided', label: 'Decided' },
    { value: 'revisited', label: 'Revisited' },
  ];

  const filtered = useMemo(() => {
    return decisions
      .filter((d) => {
        if (workstreamFilter && !d.relatedWorkstreamIds.includes(workstreamFilter)) return false;
        if (statusFilter && d.status !== statusFilter) return false;
        if (search) {
          const s = search.toLowerCase();
          return d.title.toLowerCase().includes(s) || d.decision.toLowerCase().includes(s) || d.rationale.toLowerCase().includes(s);
        }
        return true;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [decisions, search, workstreamFilter, statusFilter]);

  const handleAddComment = (decId: string, content: string) => {
    addDecisionComment(decId, content, currentUser.name);
  };

  const handleAddDecision = (dec: Decision) => {
    addDecision(dec);
    setShowLogForm(false);
  };

  return (
    <div>
      <PageHeader
        title="Decisions"
        description="Track and discuss program decisions"
        actions={<Button size="sm" onClick={() => setShowLogForm(true)}><Plus size={14} /> Log Decision</Button>}
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        workstreamFilter={workstreamFilter}
        onWorkstreamChange={setWorkstreamFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        statusOptions={statusOptions}
      />

      <div
        style={{
          border: '1px solid var(--color-border-subtle)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '100px 1fr 180px 120px',
            background: 'var(--color-bg-secondary)',
          }}
        >
          <div style={{ padding: '8px 12px', fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</div>
          <div style={{ padding: '8px 12px', fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Title</div>
          <div style={{ padding: '8px 12px', fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Workstreams</div>
          <div style={{ padding: '8px 12px', fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'right' }}>Date</div>
        </div>

        {/* Decision rows */}
        {filtered.map((dec) => {
          const isExpanded = expandedId === dec.id;
          return (
            <div key={dec.id}>
              <div
                role="button"
                tabIndex={0}
                onClick={() => setExpandedId(isExpanded ? null : dec.id)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setExpandedId(isExpanded ? null : dec.id); } }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 1fr 180px 120px',
                  borderTop: '1px solid var(--color-border-subtle)',
                  background: isExpanded ? 'var(--color-bg-selected)' : 'var(--color-bg-primary)',
                  cursor: 'pointer',
                  transition: 'background var(--transition-fast)',
                }}
              >
                <div style={{ padding: '8px 12px', display: 'flex', alignItems: 'center' }}>
                  <DecisionStatusBadge status={dec.status} />
                </div>
                <div style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                  {isExpanded ? <ChevronDown size={14} style={{ flexShrink: 0, color: 'var(--color-text-tertiary)' }} /> : <ChevronRight size={14} style={{ flexShrink: 0, color: 'var(--color-text-tertiary)' }} />}
                  <span style={{ fontWeight: 500, fontSize: 'var(--font-size-sm)' }}>{dec.title}</span>
                </div>
                <div style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                  {dec.relatedWorkstreamIds.map((wsId) => {
                    const ws = workstreams.find((w) => w.id === wsId);
                    return ws ? <Badge key={wsId} variant="default" size="sm">{ws.name}</Badge> : null;
                  })}
                </div>
                <div style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                  <TimeAgo date={dec.createdAt} />
                </div>
              </div>

              {/* Expanded detail panel */}
              {isExpanded && (
                <div
                  style={{
                    borderTop: '1px solid var(--color-border-subtle)',
                    background: 'var(--color-bg-selected)',
                    padding: 'var(--space-lg) var(--space-xl)',
                  }}
                >
                  <Stack gap="lg">
                    {dec.decision && (
                      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', margin: 0 }}>
                        {dec.decision}
                      </p>
                    )}

                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 'var(--space-xs)' }}>
                        Rationale
                      </div>
                      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                        {dec.rationale}
                      </p>
                    </div>

                    {dec.alternatives.length > 0 && (
                      <div>
                        <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 'var(--space-xs)' }}>
                          Alternatives Considered
                        </div>
                        <ul style={{ margin: 0, paddingLeft: 'var(--space-lg)' }}>
                          {dec.alternatives.map((alt, i) => (
                            <li key={i} style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-xs)' }}>
                              {alt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 'var(--space-sm)' }}>
                        Decision Makers
                      </div>
                      <Stack direction="row" gap="sm" wrap>
                        {dec.decisionMakers.map((name) => (
                          <Stack key={name} direction="row" align="center" gap="xs">
                            <Avatar name={name} size={24} />
                            <span style={{ fontSize: 'var(--font-size-sm)' }}>{name}</span>
                          </Stack>
                        ))}
                      </Stack>
                    </div>

                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 'var(--space-sm)' }}>
                        Comments ({dec.comments.length})
                      </div>
                      <CommentThread
                        comments={dec.comments}
                        onAddComment={(content) => handleAddComment(dec.id, content)}
                      />
                    </div>
                  </Stack>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <LogDecisionModal open={showLogForm} onClose={() => setShowLogForm(false)} onAdd={handleAddDecision} />
    </div>
  );
}

function LogDecisionModal({ open, onClose, onAdd }: { open: boolean; onClose: () => void; onAdd: (d: Decision) => void }) {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<DecisionStatus>('proposed');
  const [decision, setDecision] = useState('');
  const [rationale, setRationale] = useState('');
  const [alternatives, setAlternatives] = useState('');
  const [makers, setMakers] = useState('');
  const [wsIds, setWsIds] = useState<string[]>([]);

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd({
      id: `dec-${Date.now()}`,
      title: title.trim(),
      status,
      decision: decision.trim(),
      rationale: rationale.trim(),
      alternatives: alternatives.split('\n').map((a) => a.trim()).filter(Boolean),
      decisionMakers: makers.split(',').map((m) => m.trim()).filter(Boolean),
      relatedWorkstreamIds: wsIds,
      comments: [],
      createdAt: new Date().toISOString(),
    });
    setTitle(''); setDecision(''); setRationale(''); setAlternatives(''); setMakers(''); setWsIds([]);
  };

  return (
    <Modal open={open} onClose={onClose} title="Log Decision" width={600}>
      <Stack gap="lg">
        <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What was decided?" />
        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as DecisionStatus)}
          options={[
            { value: 'proposed', label: 'Proposed' },
            { value: 'discussing', label: 'Discussing' },
            { value: 'decided', label: 'Decided' },
            { value: 'revisited', label: 'Revisited' },
          ]}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
          <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Decision</label>
          <textarea value={decision} onChange={(e) => setDecision(e.target.value)} rows={3}
            placeholder="Describe the decision..."
            style={{ padding: 'var(--space-sm)', border: '1px solid var(--color-border-default)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', fontFamily: 'inherit', outline: 'none', resize: 'vertical' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
          <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Rationale</label>
          <textarea value={rationale} onChange={(e) => setRationale(e.target.value)} rows={2}
            placeholder="Why was this decided?"
            style={{ padding: 'var(--space-sm)', border: '1px solid var(--color-border-default)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', fontFamily: 'inherit', outline: 'none', resize: 'vertical' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
          <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Alternatives (one per line)</label>
          <textarea value={alternatives} onChange={(e) => setAlternatives(e.target.value)} rows={2}
            placeholder="Alternative approaches considered..."
            style={{ padding: 'var(--space-sm)', border: '1px solid var(--color-border-default)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', fontFamily: 'inherit', outline: 'none', resize: 'vertical' }}
          />
        </div>
        <Input label="Decision Makers (comma-separated)" value={makers} onChange={(e) => setMakers(e.target.value)} placeholder="Alex Chen, Sarah Kim" />
        <Stack direction="row" gap="sm" justify="flex-end">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={!title.trim()}>Log Decision</Button>
        </Stack>
      </Stack>
    </Modal>
  );
}
