import { useState } from 'react';
import { Plus, Sparkles, RotateCcw, AlertTriangle, Trash2 } from 'lucide-react';
import { Card, Button, Modal, Input, Select, Toggle, Stack, Badge, SectionHeader, Table } from '../design-system';
import type { Column } from '../design-system/Table';
import { PageHeader } from '../components/PageHeader';
import { WorkstreamStatusBadge } from '../components/WorkstreamStatusBadge';
import { DataSourceIcon } from '../components/DataSourceIcon';
import { SyncStatusIndicator } from '../components/SyncStatusIndicator';
import { TimeAgo } from '../components/TimeAgo';
import { EventTypeBadge } from '../components/EventTypeBadge';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useAppData } from '../hooks/useAppData';
import { workstreams, workstreamConfigs } from '../data/mockData';
import { mockGenerations } from '../data/mockGenerations';
import {
  Workstream,
  WorkstreamConfig,
  DataSource,
  DataSourceType,
  WritingStyle,
  DataSourcePrivacy,
  Cadence,
  UpdateStatus,
  EventType,
  DecisionStatus,
  DeliverableStatus,
  TimelineEvent,
  Decision,
  Deliverable,
} from '../types';

export default function WorkstreamConfigPage() {
  const { currentUser } = useCurrentUser();
  const [selectedWsId, setSelectedWsId] = useState(
    currentUser.workstreamId || workstreams[0].id,
  );

  const selectedWs = workstreams.find((ws) => ws.id === selectedWsId)!;
  const isOwner =
    currentUser.role === 'program-lead' ||
    (currentUser.role === 'workstream-lead' && currentUser.workstreamId === selectedWsId);

  return (
    <div>
      <PageHeader title="Workstream Config" description="Data sources and settings" />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '240px 1fr',
          gap: 'var(--space-xl)',
        }}
      >
        {/* Left panel -- workstream list */}
        <Stack gap="xs">
          {workstreams.map((ws) => {
            const isActive = ws.id === selectedWsId;
            const isOwnWs =
              currentUser.role === 'program-lead' ||
              (currentUser.role === 'workstream-lead' && currentUser.workstreamId === ws.id);
            return (
              <button
                key={ws.id}
                onClick={() => setSelectedWsId(ws.id)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 'var(--space-sm) var(--space-md)',
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  background: isActive ? 'var(--color-bg-selected)' : 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'background var(--transition-fast)',
                }}
              >
                <span
                  style={{
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: isActive ? 'var(--font-weight-semibold)' : 'var(--font-weight-normal)',
                    color: isActive ? 'var(--color-interactive-primary)' : 'var(--color-text-primary)',
                  }}
                >
                  {ws.name}
                  {isOwnWs && (
                    <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginLeft: 'var(--space-xs)' }}>
                      (you)
                    </span>
                  )}
                </span>
                <WorkstreamStatusBadge status={ws.status} />
              </button>
            );
          })}
        </Stack>

        {/* Right panel -- config or read-only */}
        <div>
          {isOwner ? (
            <OwnerConfigPanel key={selectedWs.id} ws={selectedWs} />
          ) : (
            <ReadOnlyCard ws={selectedWs} />
          )}
        </div>
      </div>
    </div>
  );
}

// -- Shimmer bars for loading state ----------------------------------------

function ShimmerBars() {
  return (
    <Stack gap="sm">
      {[100, 95, 85, 60].map((width, i) => (
        <div
          key={i}
          style={{
            height: 14,
            width: `${width}%`,
            borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(90deg, var(--color-bg-tertiary) 25%, var(--color-bg-secondary) 50%, var(--color-bg-tertiary) 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
          }}
        />
      ))}
      <style>{`@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }`}</style>
    </Stack>
  );
}

// -- Status badge variant helper -------------------------------------------

function statusVariant(status: UpdateStatus): 'default' | 'warning' | 'success' {
  if (status === 'draft') return 'default';
  if (status === 'review') return 'warning';
  return 'success';
}

// -- Owner Config --------------------------------------------------------

function OwnerConfigPanel({ ws }: { ws: Workstream }) {
  const { currentUser } = useCurrentUser();
  const { updates, addUpdate, updateUpdate, timelineEvents, addTimelineEvent, addDecision } = useAppData();
  const wsConfig = workstreamConfigs.find((c) => c.workstreamId === ws.id);
  const [config, setConfig] = useState<WorkstreamConfig>(
    wsConfig || {
      workstreamId: ws.id,
      dataSources: [],
      writingStyle: 'concise',
      defaultPrivacy: 'team-only',
      notifications: {
        gchat: { enabled: false, channel: '' },
        email: { enabled: false, address: '' },
        cadence: 'weekly',
      },
    },
  );
  const [showAddSource, setShowAddSource] = useState(false);
  const [showFlagEvent, setShowFlagEvent] = useState(false);
  const [showAddDeliverable, setShowAddDeliverable] = useState(false);

  // -- Generate Update state
  const [generating, setGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');
  const [currentUpdateId, setCurrentUpdateId] = useState<string | null>(null);

  const currentUpdate = currentUpdateId
    ? updates.find((u) => u.id === currentUpdateId)
    : null;

  const handleGenerate = () => {
    setGenerating(true);
    setGeneratedContent('');
    setCurrentUpdateId(null);
    setTimeout(() => {
      const content = mockGenerations[ws.id] || 'No generation template available for this workstream.';
      setGeneratedContent(content);
      setGenerating(false);

      const newId = `upd-gen-${Date.now()}`;
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 86400000);
      addUpdate({
        id: newId,
        workstreamId: ws.id,
        content,
        status: 'draft',
        createdAt: now.toISOString(),
        syncWindow: {
          from: weekAgo.toISOString().slice(0, 10),
          to: now.toISOString().slice(0, 10),
        },
        sourceIds: config.dataSources.map((ds) => ds.id),
        author: currentUser.name,
      });
      setCurrentUpdateId(newId);
    }, 2000);
  };

  const handleStatusChange = (newStatus: UpdateStatus) => {
    if (!currentUpdateId) return;
    updateUpdate(currentUpdateId, { status: newStatus });
    if (generatedContent) {
      updateUpdate(currentUpdateId, { content: generatedContent, status: newStatus });
    }
  };

  // Recent updates for this workstream
  const recentUpdates = updates
    .filter((u) => u.workstreamId === ws.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  // Recent flagged events for this workstream
  const recentFlaggedEvents = timelineEvents
    .filter((e) => e.workstreamId === ws.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <Stack gap="xl">
      {/* Generate Update */}
      <Card padding="lg">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 'var(--space-lg)',
          }}
        >
          <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', margin: 0 }}>
            Generate Update
          </h3>
          {currentUpdate && (
            <Badge variant={statusVariant(currentUpdate.status)} size="sm">
              {currentUpdate.status}
            </Badge>
          )}
        </div>

        {generating ? (
          <ShimmerBars />
        ) : generatedContent ? (
          <Stack gap="md">
            <textarea
              value={generatedContent}
              onChange={(e) => setGeneratedContent(e.target.value)}
              rows={6}
              style={{
                width: '100%',
                padding: 'var(--space-md)',
                border: '1px solid var(--color-border-default)',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--font-size-sm)',
                fontFamily: 'inherit',
                outline: 'none',
                resize: 'vertical',
                lineHeight: 1.6,
              }}
            />
            <Stack direction="row" gap="sm" align="center" wrap>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => handleStatusChange('draft')}
                disabled={currentUpdate?.status === 'draft'}
              >
                Save Draft
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => handleStatusChange('review')}
                disabled={currentUpdate?.status === 'review'}
              >
                Submit for Review
              </Button>
              <Button
                size="sm"
                onClick={() => handleStatusChange('published')}
                disabled={currentUpdate?.status === 'published'}
              >
                Publish
              </Button>
              <button
                onClick={handleGenerate}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 'var(--font-size-xs)',
                  color: 'var(--color-interactive-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-xs)',
                  padding: 0,
                  marginLeft: 'auto',
                }}
              >
                <RotateCcw size={12} /> Regenerate
              </button>
            </Stack>
          </Stack>
        ) : (
          <Button onClick={handleGenerate}>
            <Sparkles size={14} /> Generate Update
          </Button>
        )}
      </Card>

      {/* Recent Updates */}
      <Card padding="lg">
        <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', margin: 0, marginBottom: 'var(--space-lg)' }}>
          Recent Updates
        </h3>
        {recentUpdates.length === 0 ? (
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', textAlign: 'center', padding: 'var(--space-lg)' }}>
            No updates yet.
          </p>
        ) : (
          <Stack gap="sm">
            {recentUpdates.map((u) => (
              <div
                key={u.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-md)',
                  padding: 'var(--space-sm)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <Badge variant={statusVariant(u.status)} size="sm">
                  {u.status}
                </Badge>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                    {u.content.length > 100 ? `${u.content.slice(0, 100)}...` : u.content}
                  </div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-xs)' }}>
                    <TimeAgo date={u.createdAt} />
                  </div>
                </div>
              </div>
            ))}
          </Stack>
        )}
      </Card>

      {/* Flag Event */}
      <Card padding="lg">
        <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', margin: 0, marginBottom: 'var(--space-sm)' }}>
          Flag Event
        </h3>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0, marginBottom: 'var(--space-lg)' }}>
          Flag risks, blockers, milestones, or decisions that should appear on the program timeline.
        </p>
        <Button size="sm" onClick={() => setShowFlagEvent(true)}>
          <AlertTriangle size={14} /> Flag Event
        </Button>

        {recentFlaggedEvents.length > 0 && (
          <Stack gap="sm" style={{ marginTop: 'var(--space-lg)' }}>
            {recentFlaggedEvents.map((ev) => (
              <div
                key={ev.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-md)',
                  padding: 'var(--space-sm)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <EventTypeBadge type={ev.type} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>
                    {ev.title}
                  </div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-xs)' }}>
                    <TimeAgo date={ev.date} />
                  </div>
                </div>
              </div>
            ))}
          </Stack>
        )}
      </Card>

      {/* Deliverables */}
      <DeliverablesSection workstreamId={ws.id} showAdd={showAddDeliverable} setShowAdd={setShowAddDeliverable} />

      {/* Data Sources */}
      <Card padding="lg">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 'var(--space-lg)',
          }}
        >
          <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', margin: 0 }}>
            Data Sources
          </h3>
          <Button size="sm" onClick={() => setShowAddSource(true)}>
            <Plus size={14} /> Add Source
          </Button>
        </div>
        <Stack gap="sm">
          {config.dataSources.map((ds) => (
            <DataSourceCard key={ds.id} source={ds} />
          ))}
          {config.dataSources.length === 0 && (
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)', padding: 'var(--space-lg)', textAlign: 'center' }}>
              No data sources connected yet.
            </p>
          )}
        </Stack>
      </Card>

      {/* Writing Style */}
      <Card padding="lg">
        <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', margin: 0, marginBottom: 'var(--space-lg)' }}>
          Writing Style
        </h3>
        <Stack direction="row" gap="sm" wrap>
          {(['concise', 'detailed', 'bullet-points'] as WritingStyle[]).map((style) => (
            <button
              key={style}
              onClick={() => setConfig({ ...config, writingStyle: style })}
              style={{
                flex: 1,
                padding: 'var(--space-md) var(--space-lg)',
                border: `2px solid ${config.writingStyle === style ? 'var(--color-interactive-primary)' : 'var(--color-border-default)'}`,
                borderRadius: 'var(--radius-md)',
                background: config.writingStyle === style ? 'var(--color-bg-selected)' : 'var(--color-bg-primary)',
                cursor: 'pointer',
                textAlign: 'center',
                minWidth: 120,
              }}
            >
              <div
                style={{
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)',
                  color: config.writingStyle === style ? 'var(--color-interactive-primary)' : 'var(--color-text-primary)',
                  textTransform: 'capitalize',
                }}
              >
                {style.replace('-', ' ')}
              </div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginTop: 'var(--space-xs)' }}>
                {style === 'concise' && 'Brief highlights only'}
                {style === 'detailed' && 'Full context and analysis'}
                {style === 'bullet-points' && 'Structured bullet list'}
              </div>
            </button>
          ))}
        </Stack>
      </Card>

      {/* Default Privacy */}
      <Card padding="lg">
        <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', margin: 0, marginBottom: 'var(--space-lg)' }}>
          Default Privacy
        </h3>
        <Select
          value={config.defaultPrivacy}
          onChange={(e) => setConfig({ ...config, defaultPrivacy: e.target.value as DataSourcePrivacy })}
          label="Privacy level for new sources"
          options={[
            { value: 'public', label: 'Public — visible to all' },
            { value: 'team-only', label: 'Team Only — visible to program members' },
            { value: 'private', label: 'Private — only you' },
          ]}
        />
      </Card>

      {/* Notifications */}
      <Card padding="lg">
        <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)', margin: 0, marginBottom: 'var(--space-lg)' }}>
          Notifications
        </h3>
        <Stack gap="lg">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Google Chat</div>
              {config.notifications.gchat.channel && (
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                  {config.notifications.gchat.channel}
                </div>
              )}
            </div>
            <Toggle
              checked={config.notifications.gchat.enabled}
              onChange={(checked) =>
                setConfig({
                  ...config,
                  notifications: {
                    ...config.notifications,
                    gchat: { ...config.notifications.gchat, enabled: checked },
                  },
                })
              }
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Email</div>
              {config.notifications.email.address && (
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                  {config.notifications.email.address}
                </div>
              )}
            </div>
            <Toggle
              checked={config.notifications.email.enabled}
              onChange={(checked) =>
                setConfig({
                  ...config,
                  notifications: {
                    ...config.notifications,
                    email: { ...config.notifications.email, enabled: checked },
                  },
                })
              }
            />
          </div>
          <Select
            label="Update Cadence"
            value={config.notifications.cadence}
            onChange={(e) =>
              setConfig({
                ...config,
                notifications: { ...config.notifications, cadence: e.target.value as Cadence },
              })
            }
            options={[
              { value: 'daily', label: 'Daily' },
              { value: 'weekly', label: 'Weekly' },
              { value: 'biweekly', label: 'Biweekly' },
              { value: 'custom', label: 'Custom' },
            ]}
          />
        </Stack>
      </Card>

      {/* Add Source Modal */}
      <AddSourceModal
        open={showAddSource}
        onClose={() => setShowAddSource(false)}
        onAdd={(source) => {
          setConfig({ ...config, dataSources: [...config.dataSources, source] });
          setShowAddSource(false);
        }}
      />

      {/* Flag Event Modal */}
      <FlagEventModal
        open={showFlagEvent}
        onClose={() => setShowFlagEvent(false)}
        workstreamId={ws.id}
        onSubmit={(event) => {
          addTimelineEvent(event.timelineEvent);
          if (event.decision) {
            addDecision(event.decision);
          }
          setShowFlagEvent(false);
        }}
      />
    </Stack>
  );
}

// -- Data Source Card -----------------------------------------------------

function DataSourceCard({ source }: { source: DataSource }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-md)',
        padding: 'var(--space-md)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--color-border-subtle)',
      }}
    >
      <DataSourceIcon type={source.type} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>
          {source.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginTop: 'var(--space-xs)' }}>
          <SyncStatusIndicator status={source.status} />
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
            Last sync: <TimeAgo date={source.lastSync} />
          </span>
        </div>
      </div>
      <Badge variant="default">{source.privacyLevel}</Badge>
    </div>
  );
}

// -- Read-Only Card -------------------------------------------------------

function ReadOnlyCard({ ws }: { ws: Workstream }) {
  const wsConfig = workstreamConfigs.find((c) => c.workstreamId === ws.id);
  const { deliverables } = useAppData();
  const sourceCount = wsConfig?.dataSources.length || 0;
  const wsDeliverables = deliverables.filter((d) => d.workstreamId === ws.id);

  return (
    <Stack gap="lg">
      <Card padding="lg">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-semibold)', margin: 0 }}>
            {ws.name}
          </h3>
          <WorkstreamStatusBadge status={ws.status} />
        </div>
        <Stack gap="sm" style={{ marginTop: 'var(--space-lg)' }}>
          <InfoRow label="Lead" value={ws.lead} />
          <InfoRow label="Sources connected" value={String(sourceCount)} />
          <InfoRow label="Writing style" value={wsConfig?.writingStyle.replace('-', ' ') || '—'} />
          <InfoRow label="Update cadence" value={wsConfig?.notifications.cadence || '—'} />
        </Stack>
        <div
          style={{
            marginTop: 'var(--space-xl)',
            padding: 'var(--space-md)',
            background: 'var(--color-bg-secondary)',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-tertiary)',
            textAlign: 'center',
          }}
        >
          You don't have edit access to this workstream's configuration.
        </div>
      </Card>
      {wsDeliverables.length > 0 && (
        <Card padding="lg">
          <SectionHeader title="Deliverables" count={wsDeliverables.length} />
          <Stack gap="sm" style={{ marginTop: 'var(--space-md)' }}>
            {wsDeliverables.map((d) => (
              <div
                key={d.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-md)',
                  padding: 'var(--space-sm)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <span style={{ flex: 1, fontSize: 'var(--font-size-sm)', fontWeight: 500 }}>{d.title}</span>
                <Badge variant={d.status === 'completed' ? 'success' : d.status === 'blocked' ? 'error' : d.status === 'in-progress' ? 'info' : 'default'} size="sm">
                  {d.status}
                </Badge>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{d.progress}%</span>
              </div>
            ))}
          </Stack>
        </Card>
      )}
    </Stack>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-xs) 0' }}>
      <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{label}</span>
      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', textTransform: 'capitalize' }}>{value}</span>
    </div>
  );
}

// -- Flag Event Modal -----------------------------------------------------

function FlagEventModal({
  open,
  onClose,
  workstreamId,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  workstreamId: string;
  onSubmit: (result: { timelineEvent: TimelineEvent; decision?: Decision }) => void;
}) {
  const [eventType, setEventType] = useState<EventType>('risk');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  // Decision-specific fields
  const [decisionText, setDecisionText] = useState('');
  const [rationale, setRationale] = useState('');
  const [alternatives, setAlternatives] = useState('');
  const [decisionStatus, setDecisionStatus] = useState<DecisionStatus>('proposed');
  const [decisionMakers, setDecisionMakers] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) return;

    const now = new Date().toISOString();
    const timelineEvent: TimelineEvent = {
      id: `ev-flag-${Date.now()}`,
      date: now,
      type: eventType,
      title: title.trim(),
      description: description.trim(),
      workstreamId,
      comments: [],
    };

    let decision: Decision | undefined;
    if (eventType === 'decision') {
      decision = {
        id: `dec-flag-${Date.now()}`,
        title: title.trim(),
        status: decisionStatus,
        decision: decisionText.trim(),
        rationale: rationale.trim(),
        alternatives: alternatives.split('\n').map((a) => a.trim()).filter(Boolean),
        decisionMakers: decisionMakers.split(',').map((m) => m.trim()).filter(Boolean),
        relatedWorkstreamIds: [workstreamId],
        comments: [],
        createdAt: now,
      };
    }

    onSubmit({ timelineEvent, decision });

    // Reset
    setTitle('');
    setDescription('');
    setEventType('risk');
    setDecisionText('');
    setRationale('');
    setAlternatives('');
    setDecisionStatus('proposed');
    setDecisionMakers('');
  };

  return (
    <Modal open={open} onClose={onClose} title="Flag Event" width={600}>
      <Stack gap="lg">
        <Select
          label="Type"
          value={eventType}
          onChange={(e) => setEventType(e.target.value as EventType)}
          options={[
            { value: 'risk', label: 'Risk' },
            { value: 'blocker', label: 'Blocker' },
            { value: 'milestone', label: 'Milestone' },
            { value: 'decision', label: 'Decision' },
          ]}
        />
        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Brief title for this event"
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
          <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Describe the event..."
            style={{
              padding: 'var(--space-sm)',
              border: '1px solid var(--color-border-default)',
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--font-size-sm)',
              fontFamily: 'inherit',
              outline: 'none',
              resize: 'vertical',
            }}
          />
        </div>

        {eventType === 'decision' && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
              <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
                Decision
              </label>
              <textarea
                value={decisionText}
                onChange={(e) => setDecisionText(e.target.value)}
                rows={2}
                placeholder="What was decided?"
                style={{
                  padding: 'var(--space-sm)',
                  border: '1px solid var(--color-border-default)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--font-size-sm)',
                  fontFamily: 'inherit',
                  outline: 'none',
                  resize: 'vertical',
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
              <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
                Rationale
              </label>
              <textarea
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
                rows={2}
                placeholder="Why was this decided?"
                style={{
                  padding: 'var(--space-sm)',
                  border: '1px solid var(--color-border-default)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--font-size-sm)',
                  fontFamily: 'inherit',
                  outline: 'none',
                  resize: 'vertical',
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
              <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
                Alternatives (one per line)
              </label>
              <textarea
                value={alternatives}
                onChange={(e) => setAlternatives(e.target.value)}
                rows={2}
                placeholder="Alternative approaches considered..."
                style={{
                  padding: 'var(--space-sm)',
                  border: '1px solid var(--color-border-default)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--font-size-sm)',
                  fontFamily: 'inherit',
                  outline: 'none',
                  resize: 'vertical',
                }}
              />
            </div>
            <Select
              label="Status"
              value={decisionStatus}
              onChange={(e) => setDecisionStatus(e.target.value as DecisionStatus)}
              options={[
                { value: 'proposed', label: 'Proposed' },
                { value: 'discussing', label: 'Discussing' },
                { value: 'decided', label: 'Decided' },
                { value: 'revisited', label: 'Revisited' },
              ]}
            />
            <Input
              label="Decision Makers (comma-separated)"
              value={decisionMakers}
              onChange={(e) => setDecisionMakers(e.target.value)}
              placeholder="Alex Chen, Sarah Kim"
            />
          </>
        )}

        <Stack direction="row" gap="sm" justify="flex-end">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={!title.trim()}>Flag Event</Button>
        </Stack>
      </Stack>
    </Modal>
  );
}

// -- Add Source Modal ------------------------------------------------------

function AddSourceModal({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (source: DataSource) => void;
}) {
  const [name, setName] = useState('');
  const [type, setType] = useState<DataSourceType>('dashboard');
  const [url, setUrl] = useState('');

  const handleSubmit = () => {
    if (!name.trim() || !url.trim()) return;
    onAdd({
      id: `ds-${Date.now()}`,
      type,
      name: name.trim(),
      url: url.trim(),
      lastSync: new Date().toISOString(),
      status: 'connected',
      privacyLevel: 'team-only',
    });
    setName('');
    setType('dashboard');
    setUrl('');
  };

  return (
    <Modal open={open} onClose={onClose} title="Add Data Source">
      <Stack gap="lg">
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sprint Dashboard" />
        <Select
          label="Type"
          value={type}
          onChange={(e) => setType(e.target.value as DataSourceType)}
          options={[
            { value: 'dashboard', label: 'Dashboard' },
            { value: 'meeting-notes', label: 'Meeting Notes' },
            { value: 'chat', label: 'Chat Channel' },
          ]}
        />
        <Input label="URL" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
        <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={!name.trim() || !url.trim()}>Add Source</Button>
        </div>
      </Stack>
    </Modal>
  );
}

// -- Deliverables Section ---------------------------------------------------

function DeliverablesSection({
  workstreamId,
  showAdd,
  setShowAdd,
}: {
  workstreamId: string;
  showAdd: boolean;
  setShowAdd: (v: boolean) => void;
}) {
  const { deliverables, addDeliverable, deleteDeliverable } = useAppData();
  const wsDeliverables = deliverables.filter((d) => d.workstreamId === workstreamId);

  const deliverableColumns: Column<Deliverable>[] = [
    { key: 'title', header: 'Title', render: (d) => <span style={{ fontWeight: 500 }}>{d.title}</span> },
    { key: 'dates', header: 'Dates', width: '160px', render: (d) => <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{d.startDate} → {d.endDate}</span> },
    { key: 'status', header: 'Status', width: '110px', render: (d) => <Badge variant={d.status === 'completed' ? 'success' : d.status === 'blocked' ? 'error' : d.status === 'in-progress' ? 'info' : 'default'} size="sm">{d.status}</Badge> },
    { key: 'progress', header: 'Progress', width: '80px', render: (d) => <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{d.progress}%</span> },
    { key: 'actions', header: '', width: '48px', align: 'right', render: (d) => <Button variant="ghost" size="sm" onClick={() => deleteDeliverable(d.id)}><Trash2 size={14} /></Button> },
  ];

  return (
    <Card padding="lg">
      <SectionHeader
        title="Deliverables"
        count={wsDeliverables.length}
        action={
          <Button size="sm" onClick={() => setShowAdd(true)}>
            <Plus size={14} /> Add Deliverable
          </Button>
        }
      />
      <div style={{ marginTop: 'var(--space-md)' }}>
        <Table compact columns={deliverableColumns} data={wsDeliverables} rowKey={(d) => d.id} emptyMessage="No deliverables yet." />
      </div>
      <AddDeliverableModal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        workstreamId={workstreamId}
        onAdd={(d) => {
          addDeliverable(d);
          setShowAdd(false);
        }}
      />
    </Card>
  );
}

// -- Add Deliverable Modal --------------------------------------------------

function AddDeliverableModal({
  open,
  onClose,
  workstreamId,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  workstreamId: string;
  onAdd: (deliverable: Deliverable) => void;
}) {
  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState<DeliverableStatus>('not-started');
  const [progress, setProgress] = useState('0');
  const [assignee, setAssignee] = useState('');

  const handleSubmit = () => {
    if (!title.trim() || !startDate || !endDate) return;
    onAdd({
      id: `del-${Date.now()}`,
      workstreamId,
      title: title.trim(),
      startDate,
      endDate,
      status,
      progress: Number(progress),
      assignee: assignee.trim() || undefined,
    });
    setTitle('');
    setStartDate('');
    setEndDate('');
    setStatus('not-started');
    setProgress('0');
    setAssignee('');
  };

  return (
    <Modal open={open} onClose={onClose} title="Add Deliverable" width={500}>
      <Stack gap="lg">
        <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. API v3 Migration" />
        <Stack direction="row" gap="md">
          <Input label="Start Date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          <Input label="End Date" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </Stack>
        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as DeliverableStatus)}
          options={[
            { value: 'not-started', label: 'Not Started' },
            { value: 'in-progress', label: 'In Progress' },
            { value: 'completed', label: 'Completed' },
            { value: 'blocked', label: 'Blocked' },
          ]}
        />
        <Input label="Progress (%)" type="number" value={progress} onChange={(e) => setProgress(e.target.value)} />
        <Input label="Assignee (optional)" value={assignee} onChange={(e) => setAssignee(e.target.value)} placeholder="e.g. Alex Chen" />
        <Stack direction="row" gap="sm" justify="flex-end">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={!title.trim() || !startDate || !endDate}>Add</Button>
        </Stack>
      </Stack>
    </Modal>
  );
}
