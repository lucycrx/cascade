import { useState } from 'react';
import {
  Plus, Trash2, Lock, Send, GitMerge, Flag,
} from 'lucide-react';
import {
  Card, Button, Modal, Input, Select, Toggle, Stack, Badge, Avatar, Tabs,
} from '../design-system';
import { PageHeader } from '../components/PageHeader';
import { WorkstreamStatusBadge } from '../components/WorkstreamStatusBadge';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useAppData } from '../hooks/useAppData';
import {
  workstreams as initialWorkstreams,
  goals as initialGoals,
  programMilestones as initialMilestones,
  teamMembers as initialMembers,
  workstreamDependencies as initialDeps,
  programConfig as initialConfig,
  distributionChannels as initialChannels,
} from '../data/mockData';
import {
  Workstream, Goal, ProgramMilestone, TeamMember,
  ProgramConfig, DistributionChannel,
} from '../types';

export default function AdminPage() {
  const { currentUser } = useCurrentUser();
  const [activeTab, setActiveTab] = useState('workstreams');

  if (currentUser.role !== 'program-lead') {
    return (
      <div style={{ padding: 'var(--space-3xl)', textAlign: 'center' }}>
        <Lock size={48} style={{ color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-lg)' }} />
        <h2 style={{ color: 'var(--color-text-secondary)' }}>Admin Access Required</h2>
        <p style={{ color: 'var(--color-text-tertiary)' }}>Switch to the Program Lead persona to access this page.</p>
      </div>
    );
  }

  const tabs = [
    { id: 'workstreams', label: 'Workstreams', content: <WorkstreamMgmt /> },
    { id: 'goals', label: 'Goals', content: <GoalsConfig /> },
    { id: 'milestones', label: 'Milestones', content: <MilestonesConfig /> },
    { id: 'dependencies', label: 'Dependencies', content: <DependencyViz /> },
    { id: 'team', label: 'Team', content: <TeamRoster /> },
    { id: 'privacy', label: 'Privacy', content: <PrivacyConfig /> },
    { id: 'channels', label: 'Channels', content: <ChannelsConfig /> },
    { id: 'composer', label: 'Composer', content: <UpdateComposer /> },
  ];

  return (
    <div>
      <PageHeader title="Admin" description="Program configuration and management" />
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} orientation="vertical" />
    </div>
  );
}

function SectionHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
      <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 600, margin: 0 }}>{title}</h3>
      {action}
    </div>
  );
}

// ===== Workstream Management =====
function WorkstreamMgmt() {
  const [wsList, setWsList] = useState<Workstream[]>([...initialWorkstreams]);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newLead, setNewLead] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleAdd = () => {
    if (!newName || !newLead) return;
    setWsList([...wsList, { id: `ws-${Date.now()}`, name: newName, lead: newLead, description: newDesc, status: 'on-track' }]);
    setNewName(''); setNewLead(''); setNewDesc(''); setShowAdd(false);
  };

  return (
    <Stack gap="lg">
      <SectionHeader title="Workstream Management" action={<Button size="sm" onClick={() => setShowAdd(true)}><Plus size={14} /> Add Workstream</Button>} />
      <Stack gap="sm">
        {wsList.map((ws, i) => (
          <Card key={ws.id} padding="md">
            <Stack direction="row" align="center" justify="space-between">
              <Stack direction="row" align="center" gap="md">
                <span style={{ color: 'var(--color-text-tertiary)', fontSize: 'var(--font-size-xs)', width: 20 }}>{i + 1}</span>
                <div>
                  <div style={{ fontWeight: 500 }}>{ws.name}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>Lead: {ws.lead}</div>
                </div>
              </Stack>
              <Stack direction="row" align="center" gap="sm">
                <WorkstreamStatusBadge status={ws.status} />
                <Button variant="ghost" size="sm" onClick={() => setWsList(wsList.filter((w) => w.id !== ws.id))}><Trash2 size={14} /></Button>
              </Stack>
            </Stack>
          </Card>
        ))}
      </Stack>
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Workstream">
        <Stack gap="lg">
          <Input label="Name" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <Input label="Lead" value={newLead} onChange={(e) => setNewLead(e.target.value)} />
          <Input label="Description" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} />
          <Stack direction="row" gap="sm" justify="flex-end">
            <Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button onClick={handleAdd} disabled={!newName || !newLead}>Add</Button>
          </Stack>
        </Stack>
      </Modal>
    </Stack>
  );
}

// ===== Goals =====
function GoalsConfig() {
  const [goalsList, setGoalsList] = useState<Goal[]>([...initialGoals]);
  const [showAdd, setShowAdd] = useState(false);
  const [gName, setGName] = useState('');
  const [gTarget, setGTarget] = useState('');
  const [gUnit, setGUnit] = useState('%');

  const handleAdd = () => {
    if (!gName || !gTarget) return;
    setGoalsList([...goalsList, { id: `g-${Date.now()}`, name: gName, target: Number(gTarget), current: 0, unit: gUnit, trend: 'flat', workstreamIds: [] }]);
    setGName(''); setGTarget(''); setGUnit('%'); setShowAdd(false);
  };

  return (
    <Stack gap="lg">
      <SectionHeader title="Goals Configuration" action={<Button size="sm" onClick={() => setShowAdd(true)}><Plus size={14} /> Add Goal</Button>} />
      <Stack gap="sm">
        {goalsList.map((g) => (
          <Card key={g.id} padding="md">
            <Stack direction="row" align="center" justify="space-between">
              <div>
                <div style={{ fontWeight: 500 }}>{g.name}</div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{g.current} / {g.target} {g.unit}</div>
              </div>
              <Stack direction="row" align="center" gap="sm">
                {(g.workstreamIds || []).map((wsId) => {
                  const ws = initialWorkstreams.find((w) => w.id === wsId);
                  return ws ? <Badge key={wsId} variant="default" size="sm">{ws.name}</Badge> : null;
                })}
                <Button variant="ghost" size="sm" onClick={() => setGoalsList(goalsList.filter((x) => x.id !== g.id))}><Trash2 size={14} /></Button>
              </Stack>
            </Stack>
          </Card>
        ))}
      </Stack>
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Goal">
        <Stack gap="lg">
          <Input label="Goal Name" value={gName} onChange={(e) => setGName(e.target.value)} />
          <Input label="Target" type="number" value={gTarget} onChange={(e) => setGTarget(e.target.value)} />
          <Input label="Unit" value={gUnit} onChange={(e) => setGUnit(e.target.value)} />
          <Stack direction="row" gap="sm" justify="flex-end">
            <Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button onClick={handleAdd} disabled={!gName || !gTarget}>Add</Button>
          </Stack>
        </Stack>
      </Modal>
    </Stack>
  );
}

// ===== Milestones =====
function MilestonesConfig() {
  const [milestones, setMilestones] = useState<ProgramMilestone[]>([...initialMilestones]);
  const [showAdd, setShowAdd] = useState(false);
  const [mTitle, setMTitle] = useState('');
  const [mDate, setMDate] = useState('');

  const handleAdd = () => {
    if (!mTitle || !mDate) return;
    setMilestones([...milestones, { id: `pm-${Date.now()}`, title: mTitle, targetDate: mDate, status: 'upcoming' }]);
    setMTitle(''); setMDate(''); setShowAdd(false);
  };

  return (
    <Stack gap="lg">
      <SectionHeader title="Program Milestones" action={<Button size="sm" onClick={() => setShowAdd(true)}><Plus size={14} /> Add Milestone</Button>} />
      <Stack gap="sm">
        {milestones.sort((a, b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime()).map((m) => (
          <Card key={m.id} padding="md">
            <Stack direction="row" align="center" justify="space-between">
              <Stack direction="row" align="center" gap="md">
                <Flag size={16} style={{ color: m.status === 'completed' ? 'var(--color-status-success)' : m.status === 'missed' ? 'var(--color-status-error)' : 'var(--color-interactive-primary)' }} />
                <div>
                  <div style={{ fontWeight: 500 }}>{m.title}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                    {new Date(m.targetDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
              </Stack>
              <Stack direction="row" align="center" gap="sm">
                <Badge variant={m.status === 'completed' ? 'success' : m.status === 'missed' ? 'error' : 'info'} size="sm">{m.status}</Badge>
                <Button variant="ghost" size="sm" onClick={() => setMilestones(milestones.filter((x) => x.id !== m.id))}><Trash2 size={14} /></Button>
              </Stack>
            </Stack>
          </Card>
        ))}
      </Stack>
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Milestone">
        <Stack gap="lg">
          <Input label="Title" value={mTitle} onChange={(e) => setMTitle(e.target.value)} />
          <Input label="Target Date" type="date" value={mDate} onChange={(e) => setMDate(e.target.value)} />
          <Stack direction="row" gap="sm" justify="flex-end">
            <Button variant="secondary" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button onClick={handleAdd} disabled={!mTitle || !mDate}>Add</Button>
          </Stack>
        </Stack>
      </Modal>
    </Stack>
  );
}

// ===== Dependency Viz =====
function DependencyViz() {
  const positions: Record<string, { x: number; y: number }> = {
    'ws-platform': { x: 200, y: 40 },
    'ws-mobile': { x: 400, y: 40 },
    'ws-data': { x: 200, y: 160 },
    'ws-design': { x: 400, y: 160 },
  };

  return (
    <Stack gap="lg">
      <SectionHeader title="Dependencies" />
      <Card padding="lg">
        <div style={{ position: 'relative', height: 260 }}>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="var(--color-interactive-primary)" />
              </marker>
            </defs>
            {initialDeps.map((dep) => {
              const from = positions[dep.fromId];
              const to = positions[dep.toId];
              if (!from || !to) return null;
              return (
                <line key={`${dep.fromId}-${dep.toId}`}
                  x1={from.x + 70} y1={from.y + 25} x2={to.x} y2={to.y + 25}
                  stroke="var(--color-interactive-primary)" strokeWidth={2} markerEnd="url(#arrowhead)"
                />
              );
            })}
          </svg>
          {initialWorkstreams.map((ws) => {
            const pos = positions[ws.id];
            if (!pos) return null;
            return (
              <div key={ws.id} style={{
                position: 'absolute', left: pos.x, top: pos.y, width: 140,
                padding: 'var(--space-sm) var(--space-md)',
                background: 'var(--color-bg-primary)', border: '1px solid var(--color-border-default)',
                borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', textAlign: 'center',
              }}>
                <div style={{ fontWeight: 500, fontSize: 'var(--font-size-sm)' }}>{ws.name}</div>
                <WorkstreamStatusBadge status={ws.status} />
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 'var(--space-lg)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
          <GitMerge size={12} style={{ verticalAlign: 'middle' }} /> Arrows show dependency direction
        </div>
      </Card>
    </Stack>
  );
}

// ===== Team Roster =====
function TeamRoster() {
  const [members, setMembers] = useState<TeamMember[]>([...initialMembers]);
  const [showInvite, setShowInvite] = useState(false);
  const [invName, setInvName] = useState('');
  const [invRole, setInvRole] = useState<'stakeholder' | 'workstream-lead' | 'program-lead'>('stakeholder');

  const handleInvite = () => {
    if (!invName) return;
    setMembers([...members, { id: `u-${Date.now()}`, name: invName, role: invRole }]);
    setInvName(''); setInvRole('stakeholder'); setShowInvite(false);
  };

  return (
    <Stack gap="lg">
      <SectionHeader title="Team Roster" action={<Button size="sm" onClick={() => setShowInvite(true)}><Plus size={14} /> Invite</Button>} />
      <Stack gap="sm">
        {members.map((m) => (
          <Card key={m.id} padding="sm">
            <Stack direction="row" align="center" gap="md">
              <Avatar name={m.name} size={36} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500, fontSize: 'var(--font-size-sm)' }}>{m.name}</div>
                {m.workstreamId && (
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                    {initialWorkstreams.find((w) => w.id === m.workstreamId)?.name}
                  </div>
                )}
              </div>
              <Badge variant={m.role === 'program-lead' ? 'info' : m.role === 'workstream-lead' ? 'success' : 'default'} size="sm">
                {m.role.replace('-', ' ')}
              </Badge>
            </Stack>
          </Card>
        ))}
      </Stack>
      <Modal open={showInvite} onClose={() => setShowInvite(false)} title="Invite Team Member">
        <Stack gap="lg">
          <Input label="Name" value={invName} onChange={(e) => setInvName(e.target.value)} />
          <Select label="Role" value={invRole} onChange={(e) => setInvRole(e.target.value as typeof invRole)} options={[
            { value: 'stakeholder', label: 'Stakeholder' },
            { value: 'workstream-lead', label: 'Workstream Lead' },
            { value: 'program-lead', label: 'Program Lead' },
          ]} />
          <Stack direction="row" gap="sm" justify="flex-end">
            <Button variant="secondary" onClick={() => setShowInvite(false)}>Cancel</Button>
            <Button onClick={handleInvite} disabled={!invName}>Invite</Button>
          </Stack>
        </Stack>
      </Modal>
    </Stack>
  );
}

// ===== Privacy =====
function PrivacyConfig() {
  const [config, setConfig] = useState<ProgramConfig>({ ...initialConfig });
  return (
    <Stack gap="lg">
      <SectionHeader title="Program Privacy" />
      <Card padding="lg">
        <Stack gap="xl">
          <Select label="Program Visibility" value={config.privacy}
            onChange={(e) => setConfig({ ...config, privacy: e.target.value as 'public' | 'team-only' })}
            options={[
              { value: 'public', label: 'Public — anyone can view' },
              { value: 'team-only', label: 'Team Only — members only' },
            ]}
          />
          <Toggle checked={config.archiveShareable} onChange={(checked) => setConfig({ ...config, archiveShareable: checked })} label="Allow archive sharing externally" />
        </Stack>
      </Card>
    </Stack>
  );
}

// ===== Channels =====
function ChannelsConfig() {
  const [channels, setChannels] = useState<DistributionChannel[]>([...initialChannels]);
  return (
    <Stack gap="lg">
      <SectionHeader title="Distribution Channels" />
      <Stack gap="sm">
        {channels.map((ch) => (
          <Card key={ch.id} padding="md">
            <Stack direction="row" align="center" justify="space-between">
              <Stack direction="row" align="center" gap="md">
                <Send size={16} style={{ color: 'var(--color-text-secondary)' }} />
                <div>
                  <div style={{ fontWeight: 500, fontSize: 'var(--font-size-sm)' }}>{ch.name}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', textTransform: 'capitalize' }}>{ch.type}</div>
                </div>
              </Stack>
              <Toggle checked={ch.enabled} onChange={(checked) => setChannels(channels.map((c) => c.id === ch.id ? { ...c, enabled: checked } : c))} />
            </Stack>
          </Card>
        ))}
      </Stack>
    </Stack>
  );
}

// ===== Composer =====
function UpdateComposer() {
  const { updates } = useAppData();
  const [selectedUpdates, setSelectedUpdates] = useState<string[]>([]);
  const [content, setContent] = useState('');
  const [selectedChs, setSelectedChs] = useState<string[]>(initialChannels.filter((c) => c.enabled).map((c) => c.id));

  const recentUpdates = updates.filter((u) => u.status === 'published')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6);

  const toggle = (id: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  return (
    <Stack gap="lg">
      <SectionHeader title="Program Update Composer" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-xl)' }}>
        <Card padding="lg">
          <h4 style={{ fontSize: 'var(--font-size-md)', fontWeight: 600, margin: 0, marginBottom: 'var(--space-md)' }}>Include Updates</h4>
          <Stack gap="sm">
            {recentUpdates.map((u) => {
              const ws = initialWorkstreams.find((w) => w.id === u.workstreamId);
              return (
                <label key={u.id} style={{ display: 'flex', gap: 'var(--space-sm)', alignItems: 'flex-start', cursor: 'pointer' }}>
                  <input type="checkbox" checked={selectedUpdates.includes(u.id)} onChange={() => toggle(u.id, setSelectedUpdates)} style={{ marginTop: 4 }} />
                  <div>
                    <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500 }}>{ws?.name}</div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{u.content.slice(0, 80)}...</div>
                  </div>
                </label>
              );
            })}
          </Stack>
        </Card>
        <Stack gap="lg">
          <Card padding="lg">
            <h4 style={{ fontSize: 'var(--font-size-md)', fontWeight: 600, margin: 0, marginBottom: 'var(--space-md)' }}>Composed Update</h4>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your program update here..."
              rows={10} style={{ width: '100%', padding: 'var(--space-md)', border: '1px solid var(--color-border-default)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', resize: 'vertical', fontFamily: 'inherit', outline: 'none' }}
            />
          </Card>
          <Card padding="md">
            <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, margin: 0, marginBottom: 'var(--space-sm)' }}>Distribution</h4>
            <Stack gap="xs">
              {initialChannels.map((ch) => (
                <label key={ch.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', cursor: 'pointer', fontSize: 'var(--font-size-sm)' }}>
                  <input type="checkbox" checked={selectedChs.includes(ch.id)} onChange={() => toggle(ch.id, setSelectedChs)} />
                  {ch.name}
                </label>
              ))}
            </Stack>
          </Card>
          <Button disabled={!content.trim() || selectedChs.length === 0}><Send size={14} /> Publish Update</Button>
        </Stack>
      </div>
    </Stack>
  );
}
