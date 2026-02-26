import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Card, Button, Modal, Input, Select, Toggle, Stack, Badge } from '../design-system';
import { PageHeader } from '../components/PageHeader';
import { WorkstreamStatusBadge } from '../components/WorkstreamStatusBadge';
import { DataSourceIcon } from '../components/DataSourceIcon';
import { SyncStatusIndicator } from '../components/SyncStatusIndicator';
import { TimeAgo } from '../components/TimeAgo';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { workstreams, workstreamConfigs } from '../data/mockData';
import {
  Workstream,
  WorkstreamConfig,
  DataSource,
  DataSourceType,
  WritingStyle,
  DataSourcePrivacy,
  Cadence,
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
            <OwnerConfigPanel ws={selectedWs} />
          ) : (
            <ReadOnlyCard ws={selectedWs} />
          )}
        </div>
      </div>
    </div>
  );
}

// -- Owner Config --------------------------------------------------------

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
    <Stack gap="xl">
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
  const sourceCount = wsConfig?.dataSources.length || 0;

  return (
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
