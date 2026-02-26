import { useState } from 'react';
import { Plus } from 'lucide-react';
import { tokens, Card, Button, Modal, Input, Select, Toggle, Stack, Badge } from '../design-system';
import { PageHeader } from '../components/PageHeader';
import { WorkstreamStatusBadge } from '../components/WorkstreamStatusBadge';
import { DataSourceIcon } from '../components/DataSourceIcon';
import { SyncStatusIndicator } from '../components/SyncStatusIndicator';
import { TimeAgo } from '../components/TimeAgo';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { workstreams, workstreamConfigs, dataSources } from '../data/mockData';
import {
  Workstream,
  WorkstreamConfig,
  DataSource,
  DataSourceType,
  WritingStyle,
  DataSourcePrivacy,
  Cadence,
} from '../types';

export function WorkstreamConfigPage() {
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
          gap: tokens.space.xl,
        }}
      >
        {/* Left panel — workstream list */}
        <Stack gap={tokens.space.xs}>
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
                  padding: `${tokens.space.sm} ${tokens.space.md}`,
                  border: 'none',
                  borderRadius: tokens.radius.md,
                  background: isActive ? tokens.color.bgSelected : 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: `background ${tokens.transition.fast}`,
                }}
              >
                <span
                  style={{
                    fontSize: tokens.fontSize.sm,
                    fontWeight: isActive ? tokens.fontWeight.semibold : tokens.fontWeight.normal,
                    color: isActive ? tokens.color.interactivePrimary : tokens.color.textPrimary,
                  }}
                >
                  {ws.name}
                  {isOwnWs && (
                    <span style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary, marginLeft: tokens.space.xs }}>
                      (you)
                    </span>
                  )}
                </span>
                <WorkstreamStatusBadge status={ws.status} />
              </button>
            );
          })}
        </Stack>

        {/* Right panel — config or read-only */}
        <div>
          {isOwner ? (
            <OwnerConfigPanel ws={selectedWs} />
          ) : (
            <ReadOnlyCard ws={selectedWs} />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Owner Config ─────────────────────────────────────────

function OwnerConfigPanel({ ws }: { ws: Workstream }) {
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

  return (
    <Stack gap={tokens.space.xl}>
      {/* Data Sources */}
      <Card>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: tokens.space.lg,
          }}
        >
          <h3 style={{ fontSize: tokens.fontSize.lg, fontWeight: tokens.fontWeight.semibold, margin: 0 }}>
            Data Sources
          </h3>
          <Button size="sm" onClick={() => setShowAddSource(true)}>
            <Plus size={14} /> Add Source
          </Button>
        </div>
        <Stack gap={tokens.space.sm}>
          {config.dataSources.map((ds) => (
            <DataSourceCard key={ds.id} source={ds} />
          ))}
          {config.dataSources.length === 0 && (
            <p style={{ fontSize: tokens.fontSize.sm, color: tokens.color.textTertiary, padding: tokens.space.lg, textAlign: 'center' }}>
              No data sources connected yet.
            </p>
          )}
        </Stack>
      </Card>

      {/* Writing Style */}
      <Card>
        <h3 style={{ fontSize: tokens.fontSize.lg, fontWeight: tokens.fontWeight.semibold, margin: 0, marginBottom: tokens.space.lg }}>
          Writing Style
        </h3>
        <Stack direction="row" gap={tokens.space.sm} wrap>
          {(['concise', 'detailed', 'bullet-points'] as WritingStyle[]).map((style) => (
            <button
              key={style}
              onClick={() => setConfig({ ...config, writingStyle: style })}
              style={{
                flex: 1,
                padding: `${tokens.space.md} ${tokens.space.lg}`,
                border: `2px solid ${config.writingStyle === style ? tokens.color.interactivePrimary : tokens.color.borderDefault}`,
                borderRadius: tokens.radius.md,
                background: config.writingStyle === style ? tokens.color.bgSelected : tokens.color.bgPrimary,
                cursor: 'pointer',
                textAlign: 'center',
                minWidth: 120,
              }}
            >
              <div
                style={{
                  fontSize: tokens.fontSize.sm,
                  fontWeight: tokens.fontWeight.semibold,
                  color: config.writingStyle === style ? tokens.color.interactivePrimary : tokens.color.textPrimary,
                  textTransform: 'capitalize',
                }}
              >
                {style.replace('-', ' ')}
              </div>
              <div style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary, marginTop: tokens.space.xs }}>
                {style === 'concise' && 'Brief highlights only'}
                {style === 'detailed' && 'Full context and analysis'}
                {style === 'bullet-points' && 'Structured bullet list'}
              </div>
            </button>
          ))}
        </Stack>
      </Card>

      {/* Privacy */}
      <Card>
        <h3 style={{ fontSize: tokens.fontSize.lg, fontWeight: tokens.fontWeight.semibold, margin: 0, marginBottom: tokens.space.lg }}>
          Default Privacy
        </h3>
        <Select
          value={config.defaultPrivacy}
          onChange={(e) => setConfig({ ...config, defaultPrivacy: e.target.value as DataSourcePrivacy })}
          label="Privacy level for new sources"
        >
          <option value="public">Public — visible to all</option>
          <option value="team-only">Team Only — visible to program members</option>
          <option value="private">Private — only you</option>
        </Select>
      </Card>

      {/* Notifications */}
      <Card>
        <h3 style={{ fontSize: tokens.fontSize.lg, fontWeight: tokens.fontWeight.semibold, margin: 0, marginBottom: tokens.space.lg }}>
          Notifications
        </h3>
        <Stack gap={tokens.space.lg}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: tokens.fontSize.sm, fontWeight: tokens.fontWeight.medium }}>Google Chat</div>
              {config.notifications.gchat.channel && (
                <div style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary }}>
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
              <div style={{ fontSize: tokens.fontSize.sm, fontWeight: tokens.fontWeight.medium }}>Email</div>
              {config.notifications.email.address && (
                <div style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary }}>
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
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="biweekly">Biweekly</option>
            <option value="custom">Custom</option>
          </Select>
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
    </Stack>
  );
}

// ── Data Source Card ──────────────────────────────────────

function DataSourceCard({ source }: { source: DataSource }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: tokens.space.md,
        padding: tokens.space.md,
        borderRadius: tokens.radius.md,
        border: `1px solid ${tokens.color.borderSubtle}`,
      }}
    >
      <DataSourceIcon type={source.type} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: tokens.fontSize.sm, fontWeight: tokens.fontWeight.medium }}>
          {source.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: tokens.space.md, marginTop: tokens.space.xxs }}>
          <SyncStatusIndicator status={source.status} />
          <span style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary }}>
            Last sync: <TimeAgo timestamp={source.lastSync} />
          </span>
        </div>
      </div>
      <Badge variant="default">{source.privacyLevel}</Badge>
    </div>
  );
}

// ── Read-Only Card ───────────────────────────────────────

function ReadOnlyCard({ ws }: { ws: Workstream }) {
  const wsConfig = workstreamConfigs.find((c) => c.workstreamId === ws.id);
  const sourceCount = wsConfig?.dataSources.length || 0;

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 style={{ fontSize: tokens.fontSize.xl, fontWeight: tokens.fontWeight.semibold, margin: 0 }}>
          {ws.name}
        </h3>
        <WorkstreamStatusBadge status={ws.status} />
      </div>
      <Stack gap={tokens.space.sm} style={{ marginTop: tokens.space.lg }}>
        <InfoRow label="Lead" value={ws.lead} />
        <InfoRow label="Sources connected" value={String(sourceCount)} />
        <InfoRow label="Writing style" value={wsConfig?.writingStyle.replace('-', ' ') || '—'} />
        <InfoRow label="Update cadence" value={wsConfig?.notifications.cadence || '—'} />
      </Stack>
      <div
        style={{
          marginTop: tokens.space.xl,
          padding: tokens.space.md,
          background: tokens.color.bgSecondary,
          borderRadius: tokens.radius.md,
          fontSize: tokens.fontSize.sm,
          color: tokens.color.textTertiary,
          textAlign: 'center',
        }}
      >
        You don't have edit access to this workstream's configuration.
      </div>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: `${tokens.space.xs} 0` }}>
      <span style={{ fontSize: tokens.fontSize.sm, color: tokens.color.textSecondary }}>{label}</span>
      <span style={{ fontSize: tokens.fontSize.sm, fontWeight: tokens.fontWeight.medium, textTransform: 'capitalize' }}>{value}</span>
    </div>
  );
}

// ── Add Source Modal ─────────────────────────────────────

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
      <Stack gap={tokens.space.lg}>
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sprint Dashboard" />
        <Select label="Type" value={type} onChange={(e) => setType(e.target.value as DataSourceType)}>
          <option value="dashboard">Dashboard</option>
          <option value="meeting-notes">Meeting Notes</option>
          <option value="chat">Chat Channel</option>
        </Select>
        <Input label="URL" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
        <div style={{ display: 'flex', gap: tokens.space.sm, justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={!name.trim() || !url.trim()}>Add Source</Button>
        </div>
      </Stack>
    </Modal>
  );
}
