import { useState, useMemo } from 'react';
import { ChevronDown, ChevronRight, MessageSquare, Mail } from 'lucide-react';
import { Card, Badge, Stack } from '../design-system';
import { PageHeader } from '../components/PageHeader';
import { FilterBar } from '../components/FilterBar';
import { TimeAgo } from '../components/TimeAgo';
import { programUpdates, workstreams } from '../data/mockData';
import { useAppData } from '../hooks/useAppData';

export default function ArchivePage() {
  const { updates } = useAppData();
  const [search, setSearch] = useState('');
  const [workstreamFilter, setWorkstreamFilter] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [expandedUpdates, setExpandedUpdates] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return programUpdates
      .filter((pu) => pu.status === 'published')
      .filter((pu) => {
        if (search) {
          const s = search.toLowerCase();
          if (!pu.content.toLowerCase().includes(s)) {
            const includedUpdates = updates.filter((u) => pu.includedUpdateIds.includes(u.id));
            return includedUpdates.some((u) => u.content.toLowerCase().includes(s));
          }
        }
        if (workstreamFilter) {
          const includedUpdates = updates.filter((u) => pu.includedUpdateIds.includes(u.id));
          return includedUpdates.some((u) => u.workstreamId === workstreamFilter);
        }
        return true;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [search, workstreamFilter, updates]);

  const toggleUpdate = (puId: string, updId: string) => {
    const key = `${puId}-${updId}`;
    setExpandedUpdates((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getWeekLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    const start = new Date(date);
    start.setDate(start.getDate() - start.getDay() + 1);
    return `Week of ${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  };

  return (
    <div>
      <PageHeader
        title="Archive"
        description="Published program updates"
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        workstreamFilter={workstreamFilter}
        onWorkstreamChange={setWorkstreamFilter}
      />

      <Stack gap="md">
        {filtered.length === 0 && (
          <Card padding="lg">
            <div style={{ textAlign: 'center', padding: 'var(--space-xl)', color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
              No published updates found.
            </div>
          </Card>
        )}

        {filtered.map((pu) => {
          const isExpanded = expandedId === pu.id;
          const includedUpdates = updates.filter((u) => pu.includedUpdateIds.includes(u.id));
          const involvedWorkstreams = [...new Set(includedUpdates.map((u) => u.workstreamId))]
            .map((wsId) => workstreams.find((ws) => ws.id === wsId))
            .filter(Boolean);

          return (
            <Card key={pu.id} padding="lg">
              <Stack gap="md">
                {/* Header */}
                <Stack direction="row" align="center" gap="sm" wrap>
                  <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 600, margin: 0 }}>
                    {getWeekLabel(pu.createdAt)}
                  </h3>
                  <Badge variant="success" size="sm">Published</Badge>
                  <span style={{ marginLeft: 'auto', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                    <TimeAgo date={pu.createdAt} />
                  </span>
                </Stack>

                {/* Meta line */}
                <Stack direction="row" gap="sm" align="center" wrap>
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                    {involvedWorkstreams.length} workstream{involvedWorkstreams.length !== 1 ? 's' : ''}
                  </span>
                  <span style={{ color: 'var(--color-text-tertiary)' }}>·</span>
                  <Stack direction="row" gap="xs" align="center">
                    {pu.distributionChannels.map((ch) => (
                      <Stack key={ch} direction="row" gap="xs" align="center">
                        {ch.startsWith('#') ? <MessageSquare size={12} /> : <Mail size={12} />}
                        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>{ch}</span>
                      </Stack>
                    ))}
                  </Stack>
                </Stack>

                {/* Expand toggle */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : pu.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-xs)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: 'var(--font-size-sm)', color: 'var(--color-interactive-primary)',
                    padding: 0, fontWeight: 500,
                  }}
                >
                  {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  {isExpanded ? 'Hide full update' : 'View full update'}
                </button>

                {/* Expanded content */}
                {isExpanded && (
                  <Stack gap="lg" style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 'var(--space-md)' }}>
                    {/* Full update content */}
                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 'var(--space-xs)' }}>
                        Program Update
                      </div>
                      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', margin: 0, lineHeight: 1.6 }}>
                        {pu.content}
                      </p>
                    </div>

                    {/* Included workstream updates */}
                    {includedUpdates.length > 0 && (
                      <div>
                        <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 'var(--space-sm)' }}>
                          Workstream Updates ({includedUpdates.length})
                        </div>
                        <Stack gap="sm">
                          {includedUpdates.map((upd) => {
                            const ws = workstreams.find((w) => w.id === upd.workstreamId);
                            const isUpdExpanded = expandedUpdates[`${pu.id}-${upd.id}`];
                            return (
                              <div
                                key={upd.id}
                                style={{
                                  border: '1px solid var(--color-border-subtle)',
                                  borderRadius: 'var(--radius-md)',
                                  overflow: 'hidden',
                                }}
                              >
                                <button
                                  onClick={() => toggleUpdate(pu.id, upd.id)}
                                  style={{
                                    display: 'flex', alignItems: 'center', gap: 'var(--space-sm)',
                                    width: '100%', padding: 'var(--space-sm) var(--space-md)',
                                    background: 'var(--color-bg-secondary)', border: 'none',
                                    cursor: 'pointer', fontSize: 'var(--font-size-sm)',
                                    fontWeight: 500, color: 'var(--color-text-primary)',
                                    textAlign: 'left',
                                  }}
                                >
                                  {isUpdExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                  <span>{ws?.name || 'Unknown'} update</span>
                                  <span style={{ marginLeft: 'auto', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', fontWeight: 400 }}>
                                    {upd.author}
                                  </span>
                                </button>
                                {isUpdExpanded && (
                                  <div style={{ padding: 'var(--space-md)' }}>
                                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.6 }}>
                                      {upd.content}
                                    </p>
                                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-sm)' }}>
                                      Window: {new Date(upd.syncWindow.from).toLocaleDateString()} — {new Date(upd.syncWindow.to).toLocaleDateString()}
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </Stack>
                      </div>
                    )}

                    {/* Distribution log */}
                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', marginBottom: 'var(--space-xs)' }}>
                        Distributed to
                      </div>
                      <Stack direction="row" gap="sm" wrap>
                        {pu.distributionChannels.map((ch) => (
                          <Badge key={ch} variant="default" size="sm">
                            {ch.startsWith('#') ? <MessageSquare size={10} /> : <Mail size={10} />}
                            <span style={{ marginLeft: 'var(--space-xs)' }}>{ch}</span>
                          </Badge>
                        ))}
                      </Stack>
                    </div>
                  </Stack>
                )}
              </Stack>
            </Card>
          );
        })}
      </Stack>
    </div>
  );
}
