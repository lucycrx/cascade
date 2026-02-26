import { useState, useMemo } from 'react';
import { Plus, ChevronDown, ChevronRight } from 'lucide-react';
import { Card, Button, Modal, Input, Select, Stack, Badge, Avatar } from '../design-system';
import { PageHeader } from '../components/PageHeader';
import { FilterBar } from '../components/FilterBar';
import { DecisionStatusBadge } from '../components/DecisionStatusBadge';
import { CommentThread } from '../components/CommentThread';
import { TimeAgo } from '../components/TimeAgo';
import { decisions as initialDecisions, workstreams } from '../data/mockData';
import { Decision, DecisionStatus } from '../types';

export default function DecisionsPage() {
  const [decisionsList, setDecisionsList] = useState<Decision[]>([...initialDecisions]);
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
    return decisionsList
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
  }, [decisionsList, search, workstreamFilter, statusFilter]);

  const addComment = (decId: string, content: string) => {
    setDecisionsList((prev) =>
      prev.map((d) =>
        d.id === decId
          ? { ...d, comments: [...d.comments, { id: `dc-${Date.now()}`, author: 'You', content, timestamp: new Date().toISOString() }] }
          : d,
      ),
    );
  };

  const addDecision = (dec: Decision) => {
    setDecisionsList([dec, ...decisionsList]);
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

      <Stack gap="md">
        {filtered.map((dec) => {
          const isExpanded = expandedId === dec.id;
          return (
            <Card key={dec.id} padding="lg">
              <Stack gap="md">
                <Stack direction="row" align="center" gap="sm" wrap>
                  <DecisionStatusBadge status={dec.status} />
                  {dec.relatedWorkstreamIds.map((wsId) => {
                    const ws = workstreams.find((w) => w.id === wsId);
                    return ws ? <Badge key={wsId} variant="default" size="sm">{ws.name}</Badge> : null;
                  })}
                  <span style={{ marginLeft: 'auto' }}><TimeAgo date={dec.createdAt} /></span>
                </Stack>

                <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 600, margin: 0 }}>{dec.title}</h3>

                {dec.decision && (
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', margin: 0 }}>
                    {dec.decision}
                  </p>
                )}

                <button
                  onClick={() => setExpandedId(isExpanded ? null : dec.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-xs)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: 'var(--font-size-sm)', color: 'var(--color-interactive-primary)',
                    padding: 0, fontWeight: 500,
                  }}
                >
                  {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  {isExpanded ? 'Hide details' : 'Show details'}
                </button>

                {isExpanded && (
                  <Stack gap="lg" style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 'var(--space-md)' }}>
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
                        onAddComment={(content) => addComment(dec.id, content)}
                      />
                    </div>
                  </Stack>
                )}
              </Stack>
            </Card>
          );
        })}
      </Stack>

      <LogDecisionModal open={showLogForm} onClose={() => setShowLogForm(false)} onAdd={addDecision} />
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
