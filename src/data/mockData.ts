import {
  Workstream,
  DataSource,
  Update,
  ProgramUpdate,
  TimelineEvent,
  Decision,
  Goal,
  WorkstreamDependency,
  ProgramMilestone,
  TeamMember,
  ProgramConfig,
  WorkstreamConfig,
  DistributionChannel,
} from '../types';

// ── Workstreams ──────────────────────────────────────────

export const workstreams: Workstream[] = [
  {
    id: 'ws-platform',
    name: 'Platform',
    lead: 'Alex Chen',
    status: 'on-track',
    description: 'Core platform infrastructure and API layer for the developer tooling revamp.',
  },
  {
    id: 'ws-mobile',
    name: 'Mobile',
    lead: 'Maria Garcia',
    status: 'at-risk',
    description: 'Mobile SDK and companion app for on-the-go developer workflows.',
  },
  {
    id: 'ws-data',
    name: 'Data Pipeline',
    lead: 'James Liu',
    status: 'on-track',
    description: 'Data ingestion, transformation, and analytics pipeline for developer metrics.',
  },
  {
    id: 'ws-design',
    name: 'Design System',
    lead: 'Priya Patel',
    status: 'off-track',
    description: 'Unified component library and design tokens across all Atlas surfaces.',
  },
];

// ── Data Sources ─────────────────────────────────────────

export const dataSources: DataSource[] = [
  {
    id: 'ds-1',
    type: 'dashboard',
    name: 'Platform Health Dashboard',
    url: 'https://internal.atlas/dashboards/platform',
    lastSync: '2026-02-25T10:30:00Z',
    status: 'connected',
    privacyLevel: 'team-only',
  },
  {
    id: 'ds-2',
    type: 'meeting-notes',
    name: 'Weekly Platform Standup',
    url: 'https://internal.atlas/notes/standup',
    lastSync: '2026-02-24T14:00:00Z',
    status: 'connected',
    privacyLevel: 'team-only',
  },
  {
    id: 'ds-3',
    type: 'chat',
    name: '#atlas-platform',
    url: 'https://chat.internal/atlas-platform',
    lastSync: '2026-02-25T11:00:00Z',
    status: 'syncing',
    privacyLevel: 'public',
  },
  {
    id: 'ds-4',
    type: 'dashboard',
    name: 'Mobile Crash Reports',
    url: 'https://internal.atlas/dashboards/mobile-crashes',
    lastSync: '2026-02-25T09:15:00Z',
    status: 'connected',
    privacyLevel: 'team-only',
  },
  {
    id: 'ds-5',
    type: 'meeting-notes',
    name: 'Data Pipeline Review',
    url: 'https://internal.atlas/notes/data-review',
    lastSync: '2026-02-23T16:30:00Z',
    status: 'error',
    privacyLevel: 'private',
  },
  {
    id: 'ds-6',
    type: 'chat',
    name: '#atlas-design',
    url: 'https://chat.internal/atlas-design',
    lastSync: '2026-02-25T08:45:00Z',
    status: 'connected',
    privacyLevel: 'public',
  },
];

// ── Updates ──────────────────────────────────────────────

export const updates: Update[] = [
  {
    id: 'upd-1',
    workstreamId: 'ws-platform',
    content: 'Completed API gateway migration to v3. All endpoints now support GraphQL subscriptions. Performance benchmarks show 40% improvement in p99 latency.',
    status: 'published',
    createdAt: '2026-02-24T10:00:00Z',
    syncWindow: { from: '2026-02-17T00:00:00Z', to: '2026-02-24T00:00:00Z' },
    sourceIds: ['ds-1', 'ds-2'],
    author: 'Alex Chen',
  },
  {
    id: 'upd-2',
    workstreamId: 'ws-mobile',
    content: 'Mobile SDK beta 2 delayed due to iOS 19 compatibility issues. Crash rate on Android reduced from 2.1% to 0.8%. Need additional QA resources for release candidate.',
    status: 'published',
    createdAt: '2026-02-24T11:30:00Z',
    syncWindow: { from: '2026-02-17T00:00:00Z', to: '2026-02-24T00:00:00Z' },
    sourceIds: ['ds-4'],
    author: 'Maria Garcia',
  },
  {
    id: 'upd-3',
    workstreamId: 'ws-data',
    content: 'Real-time streaming pipeline now processing 500K events/sec. Schema registry v2 deployed. Migration of legacy batch jobs 80% complete.',
    status: 'published',
    createdAt: '2026-02-24T09:00:00Z',
    syncWindow: { from: '2026-02-17T00:00:00Z', to: '2026-02-24T00:00:00Z' },
    sourceIds: ['ds-5'],
    author: 'James Liu',
  },
  {
    id: 'upd-4',
    workstreamId: 'ws-design',
    content: 'Component audit complete — 47 components need migration to new token system. Dark mode support blocked on platform token finalization. Typography scale finalized.',
    status: 'review',
    createdAt: '2026-02-24T14:00:00Z',
    syncWindow: { from: '2026-02-17T00:00:00Z', to: '2026-02-24T00:00:00Z' },
    sourceIds: ['ds-6'],
    author: 'Priya Patel',
  },
  {
    id: 'upd-5',
    workstreamId: 'ws-platform',
    content: 'Auth service refactor shipped. SSO integration with SAML 2.0 tested and verified. Rate limiting rules updated for new API tiers.',
    status: 'published',
    createdAt: '2026-02-17T10:00:00Z',
    syncWindow: { from: '2026-02-10T00:00:00Z', to: '2026-02-17T00:00:00Z' },
    sourceIds: ['ds-1', 'ds-3'],
    author: 'Alex Chen',
  },
  {
    id: 'upd-6',
    workstreamId: 'ws-mobile',
    content: 'Push notification infrastructure rebuilt for improved delivery rates. Beta 1 feedback collected — 23 issues logged, 15 resolved. Team onboarded new iOS engineer.',
    status: 'published',
    createdAt: '2026-02-17T11:00:00Z',
    syncWindow: { from: '2026-02-10T00:00:00Z', to: '2026-02-17T00:00:00Z' },
    sourceIds: ['ds-4'],
    author: 'Maria Garcia',
  },
  {
    id: 'upd-7',
    workstreamId: 'ws-data',
    content: 'Data warehouse migration Phase 2 complete. Query performance improved 3x for aggregate reports. Started work on real-time streaming pipeline.',
    status: 'published',
    createdAt: '2026-02-17T09:00:00Z',
    syncWindow: { from: '2026-02-10T00:00:00Z', to: '2026-02-17T00:00:00Z' },
    sourceIds: ['ds-5'],
    author: 'James Liu',
  },
  {
    id: 'upd-8',
    workstreamId: 'ws-platform',
    content: 'Initial API gateway v3 prototype. Load testing infrastructure set up. Identified 12 breaking changes requiring migration guides.',
    status: 'published',
    createdAt: '2026-02-10T10:00:00Z',
    syncWindow: { from: '2026-02-03T00:00:00Z', to: '2026-02-10T00:00:00Z' },
    sourceIds: ['ds-1'],
    author: 'Alex Chen',
  },
];

// ── Program Updates ──────────────────────────────────────

export const programUpdates: ProgramUpdate[] = [
  {
    id: 'pu-1',
    includedUpdateIds: ['upd-1', 'upd-2', 'upd-3', 'upd-4'],
    content: 'This week Project Atlas made significant progress across infrastructure and data. The Platform team completed the API gateway migration with impressive performance gains. Mobile faces delays due to iOS 19 compatibility but has dramatically improved Android stability. Data Pipeline is scaling well with real-time processing. Design System is progressing on the component audit but remains blocked on token finalization.',
    status: 'published',
    createdAt: '2026-02-24T16:00:00Z',
    distributionChannels: ['#atlas-updates', 'atlas-team@company.com'],
  },
  {
    id: 'pu-2',
    includedUpdateIds: ['upd-5', 'upd-6', 'upd-7'],
    content: 'Project Atlas Week 7 update: Platform shipped auth refactor with SSO support. Mobile rebuilt push notifications and is processing beta feedback. Data Pipeline completed warehouse migration Phase 2 with 3x query improvements.',
    status: 'published',
    createdAt: '2026-02-17T16:00:00Z',
    distributionChannels: ['#atlas-updates', 'atlas-team@company.com'],
  },
  {
    id: 'pu-3',
    includedUpdateIds: ['upd-8'],
    content: 'Project Atlas Week 6: Platform prototyped API gateway v3 and set up load testing. Data and Mobile workstreams focused on foundational work for upcoming feature pushes.',
    status: 'published',
    createdAt: '2026-02-10T16:00:00Z',
    distributionChannels: ['#atlas-updates'],
  },
];

// ── Timeline Events ──────────────────────────────────────

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'evt-1',
    date: '2026-02-25T09:00:00Z',
    type: 'blocker',
    title: 'Design tokens not finalized',
    description: 'Design system dark mode implementation blocked until platform team finalizes token schema. Estimated 1 week delay.',
    workstreamId: 'ws-design',
    comments: [
      { id: 'c1', author: 'Priya Patel', content: 'Need token schema from Platform by EOW to stay on schedule.', timestamp: '2026-02-25T09:30:00Z' },
      { id: 'c2', author: 'Alex Chen', content: 'Working on it — will have a draft by Wednesday.', timestamp: '2026-02-25T10:15:00Z' },
    ],
  },
  {
    id: 'evt-2',
    date: '2026-02-24T14:00:00Z',
    type: 'milestone',
    title: 'API Gateway v3 migration complete',
    description: 'Successfully migrated all 47 API endpoints to the new v3 gateway with GraphQL subscription support.',
    workstreamId: 'ws-platform',
    comments: [
      { id: 'c3', author: 'Sarah Kim', content: 'Great work team! The perf numbers are impressive.', timestamp: '2026-02-24T15:00:00Z' },
    ],
  },
  {
    id: 'evt-3',
    date: '2026-02-23T11:00:00Z',
    type: 'risk',
    title: 'iOS 19 compatibility issues',
    description: 'New iOS 19 APIs have breaking changes affecting our push notification and background sync modules.',
    workstreamId: 'ws-mobile',
    comments: [
      { id: 'c4', author: 'Maria Garcia', content: 'Filed radar with Apple. Workaround in progress.', timestamp: '2026-02-23T12:00:00Z' },
      { id: 'c5', author: 'Sarah Kim', content: 'Should we flag this to leadership?', timestamp: '2026-02-23T13:00:00Z' },
      { id: 'c6', author: 'Maria Garcia', content: 'Yes, adding to risk register. May impact beta timeline by 1-2 weeks.', timestamp: '2026-02-23T14:00:00Z' },
    ],
  },
  {
    id: 'evt-4',
    date: '2026-02-22T10:00:00Z',
    type: 'decision',
    title: 'Adopted GraphQL subscriptions for real-time',
    description: 'Decided to use GraphQL subscriptions instead of WebSockets for real-time data updates across all Atlas surfaces.',
    workstreamId: 'ws-platform',
    comments: [],
  },
  {
    id: 'evt-5',
    date: '2026-02-20T16:00:00Z',
    type: 'milestone',
    title: 'Real-time pipeline reaches 500K events/sec',
    description: 'Streaming pipeline throughput target achieved. Processing is stable with p99 < 50ms.',
    workstreamId: 'ws-data',
    comments: [
      { id: 'c7', author: 'James Liu', content: 'Next target: 1M events/sec by end of March.', timestamp: '2026-02-20T17:00:00Z' },
    ],
  },
  {
    id: 'evt-6',
    date: '2026-02-18T09:00:00Z',
    type: 'blocker',
    title: 'Legacy batch job migration stalled',
    description: 'Three legacy batch jobs have undocumented dependencies on deprecated data formats. Need archaeology session to untangle.',
    workstreamId: 'ws-data',
    comments: [
      { id: 'c8', author: 'James Liu', content: 'Scheduling deep-dive with the original authors next week.', timestamp: '2026-02-18T10:00:00Z' },
    ],
  },
  {
    id: 'evt-7',
    date: '2026-02-15T14:00:00Z',
    type: 'milestone',
    title: 'Auth service refactor shipped',
    description: 'SSO integration with SAML 2.0 is live. All teams can now use centralized authentication.',
    workstreamId: 'ws-platform',
    comments: [],
  },
  {
    id: 'evt-8',
    date: '2026-02-13T11:00:00Z',
    type: 'risk',
    title: 'Android crash rate elevated',
    description: 'Android crash rate spiked to 2.1% after beta 1 release. Primarily affecting devices with < 4GB RAM.',
    workstreamId: 'ws-mobile',
    comments: [
      { id: 'c9', author: 'Maria Garcia', content: 'Root cause identified — memory leak in image caching. Fix in progress.', timestamp: '2026-02-13T15:00:00Z' },
    ],
  },
  {
    id: 'evt-9',
    date: '2026-02-10T09:00:00Z',
    type: 'decision',
    title: 'Typography scale finalized',
    description: 'Agreed on a modular type scale: 11/13/15/17/20/24/32px. All components will adopt this by end of sprint.',
    workstreamId: 'ws-design',
    comments: [],
  },
  {
    id: 'evt-10',
    date: '2026-02-07T10:00:00Z',
    type: 'milestone',
    title: 'Component audit complete',
    description: 'Audited all 47 existing components. 23 need full redesign, 18 need token migration, 6 are deprecated.',
    workstreamId: 'ws-design',
    comments: [],
  },
  {
    id: 'evt-11',
    date: '2026-02-03T15:00:00Z',
    type: 'risk',
    title: 'Data warehouse query performance degradation',
    description: 'Aggregate report queries taking 3x longer than baseline after data volume increase.',
    workstreamId: 'ws-data',
    comments: [],
  },
  {
    id: 'evt-12',
    date: '2026-01-28T11:00:00Z',
    type: 'milestone',
    title: 'Project Atlas kickoff',
    description: 'Formal kickoff of the developer tooling revamp initiative. All four workstreams aligned on Q1 goals.',
    workstreamId: 'ws-platform',
    comments: [
      { id: 'c10', author: 'Sarah Kim', content: 'Excited to get this started. Let\'s build something great.', timestamp: '2026-01-28T12:00:00Z' },
    ],
  },
];

// ── Decisions ────────────────────────────────────────────

export const decisions: Decision[] = [
  {
    id: 'dec-1',
    title: 'Adopt GraphQL subscriptions for real-time updates',
    status: 'decided',
    decision: 'Use GraphQL subscriptions over native WebSockets for all real-time data flows in Atlas.',
    rationale: 'GraphQL subscriptions integrate seamlessly with our existing query layer, reduce boilerplate, and allow us to leverage the same authorization model. WebSockets would require a separate auth system and custom message protocols.',
    alternatives: ['Raw WebSockets with custom protocol', 'Server-Sent Events (SSE)', 'Long polling'],
    decisionMakers: ['Alex Chen', 'Sarah Kim'],
    relatedWorkstreamIds: ['ws-platform', 'ws-data'],
    comments: [
      { id: 'dc1', author: 'James Liu', content: 'This aligns well with our streaming pipeline architecture.', timestamp: '2026-02-22T11:00:00Z' },
      { id: 'dc2', author: 'Maria Garcia', content: 'Will mobile SDK support this natively or do we need a wrapper?', timestamp: '2026-02-22T12:00:00Z' },
      { id: 'dc3', author: 'Alex Chen', content: 'Native support in the SDK. We\'ll ship a thin client library.', timestamp: '2026-02-22T13:00:00Z' },
    ],
    createdAt: '2026-02-22T10:00:00Z',
  },
  {
    id: 'dec-2',
    title: 'Modular type scale for Design System',
    status: 'decided',
    decision: 'Adopt a 7-step modular type scale: 11/13/15/17/20/24/32px.',
    rationale: 'Provides sufficient differentiation for all UI contexts (captions through page titles) while maintaining visual harmony. Based on audit of existing usage across 47 components.',
    alternatives: ['8-step scale with 10px base', 'Fluid typography with clamp()'],
    decisionMakers: ['Priya Patel', 'Sarah Kim'],
    relatedWorkstreamIds: ['ws-design'],
    comments: [
      { id: 'dc4', author: 'Alex Chen', content: 'Works well with our spacing tokens. Approved from platform side.', timestamp: '2026-02-10T10:00:00Z' },
    ],
    createdAt: '2026-02-10T09:00:00Z',
  },
  {
    id: 'dec-3',
    title: 'Mobile SDK minimum OS versions',
    status: 'discussing',
    decision: 'Proposed: iOS 17+ and Android 12+',
    rationale: 'These versions cover 94% of our user base while allowing us to use modern APIs without excessive polyfills.',
    alternatives: ['iOS 16+ / Android 11+ (wider support)', 'iOS 18+ / Android 13+ (latest only)'],
    decisionMakers: ['Maria Garcia', 'Sarah Kim'],
    relatedWorkstreamIds: ['ws-mobile'],
    comments: [
      { id: 'dc5', author: 'Sarah Kim', content: 'What percentage of users would we lose with iOS 18+?', timestamp: '2026-02-20T10:00:00Z' },
      { id: 'dc6', author: 'Maria Garcia', content: 'About 18%. Too aggressive for a v1 launch.', timestamp: '2026-02-20T11:00:00Z' },
    ],
    createdAt: '2026-02-19T14:00:00Z',
  },
  {
    id: 'dec-4',
    title: 'Data retention policy for developer metrics',
    status: 'proposed',
    decision: 'Retain raw event data for 90 days, aggregated data indefinitely.',
    rationale: 'Balances storage costs with the need for historical trend analysis. Aggregated data is sufficient for most reporting needs beyond 90 days.',
    alternatives: ['30-day raw / 1-year aggregated', '180-day raw / indefinite aggregated'],
    decisionMakers: ['James Liu', 'Sarah Kim'],
    relatedWorkstreamIds: ['ws-data'],
    comments: [],
    createdAt: '2026-02-24T09:00:00Z',
  },
  {
    id: 'dec-5',
    title: 'Component library packaging strategy',
    status: 'revisited',
    decision: 'Originally: monorepo with single package. Now reconsidering tree-shakeable individual packages.',
    rationale: 'Initial monorepo approach led to 340KB bundle for consumers only using a few components. Individual packages would allow better tree-shaking.',
    alternatives: ['Single package with barrel exports', 'Individual packages per component', 'Single package with subpath exports'],
    decisionMakers: ['Priya Patel', 'Alex Chen'],
    relatedWorkstreamIds: ['ws-design', 'ws-platform'],
    comments: [
      { id: 'dc7', author: 'Alex Chen', content: 'Subpath exports might give us the best of both worlds.', timestamp: '2026-02-21T16:00:00Z' },
      { id: 'dc8', author: 'Priya Patel', content: 'Agreed. Let me prototype that approach this week.', timestamp: '2026-02-21T17:00:00Z' },
    ],
    createdAt: '2026-02-05T10:00:00Z',
  },
  {
    id: 'dec-6',
    title: 'API versioning strategy',
    status: 'decided',
    decision: 'Use URL-based versioning (/v3/) with a 6-month deprecation window for old versions.',
    rationale: 'URL-based versioning is explicit, easy to route, and well-understood by consumers. Header-based versioning is harder to test and debug.',
    alternatives: ['Header-based versioning', 'Query parameter versioning', 'Content negotiation'],
    decisionMakers: ['Alex Chen', 'Sarah Kim'],
    relatedWorkstreamIds: ['ws-platform'],
    comments: [],
    createdAt: '2026-02-01T10:00:00Z',
  },
];

// ── Goals ────────────────────────────────────────────────

export const goals: Goal[] = [
  { id: 'goal-1', name: 'API Migration', target: 47, current: 47, unit: 'endpoints', trend: 'up' },
  { id: 'goal-2', name: 'Mobile Crash Rate', target: 0.5, current: 0.8, unit: '%', trend: 'down' },
  { id: 'goal-3', name: 'Pipeline Throughput', target: 1000000, current: 500000, unit: 'events/sec', trend: 'up' },
  { id: 'goal-4', name: 'Component Migration', target: 47, current: 0, unit: 'components', trend: 'flat' },
  { id: 'goal-5', name: 'Batch Job Migration', target: 100, current: 80, unit: '%', trend: 'up' },
  { id: 'goal-6', name: 'Test Coverage', target: 90, current: 72, unit: '%', trend: 'up' },
  { id: 'goal-7', name: 'P99 Latency', target: 100, current: 85, unit: 'ms', trend: 'down' },
  { id: 'goal-8', name: 'Developer NPS', target: 50, current: 34, unit: 'score', trend: 'up' },
];

// ── Program Milestones ───────────────────────────────────

export const programMilestones: ProgramMilestone[] = [
  { id: 'pm-1', title: 'Project Atlas Kickoff', targetDate: '2026-01-28', status: 'completed' },
  { id: 'pm-2', title: 'Beta Launch', targetDate: '2026-03-15', status: 'upcoming' },
  { id: 'pm-3', title: 'GA Release', targetDate: '2026-04-30', status: 'upcoming' },
];

// ── Team Members ─────────────────────────────────────────

export const teamMembers: TeamMember[] = [
  { id: 'u1', name: 'Sarah Kim', role: 'program-lead' },
  { id: 'u2', name: 'Alex Chen', role: 'workstream-lead', workstreamId: 'ws-platform' },
  { id: 'u3', name: 'Maria Garcia', role: 'workstream-lead', workstreamId: 'ws-mobile' },
  { id: 'u4', name: 'James Liu', role: 'workstream-lead', workstreamId: 'ws-data' },
  { id: 'u5', name: 'Priya Patel', role: 'workstream-lead', workstreamId: 'ws-design' },
  { id: 'u6', name: 'David Park', role: 'stakeholder' },
  { id: 'u7', name: 'Lisa Wang', role: 'stakeholder' },
  { id: 'u8', name: 'Omar Hassan', role: 'stakeholder' },
];

// ── Dependencies ─────────────────────────────────────────

export const workstreamDependencies: WorkstreamDependency[] = [
  { fromId: 'ws-mobile', toId: 'ws-platform' },
  { fromId: 'ws-design', toId: 'ws-platform' },
];

// ── Program Config ───────────────────────────────────────

export const programConfig: ProgramConfig = {
  id: 'prog-atlas',
  name: 'Project Atlas',
  privacy: 'team-only',
  archiveShareable: true,
};

// ── Workstream Configs ───────────────────────────────────

export const workstreamConfigs: WorkstreamConfig[] = [
  {
    workstreamId: 'ws-platform',
    dataSources: [dataSources[0], dataSources[1], dataSources[2]],
    writingStyle: 'concise',
    defaultPrivacy: 'team-only',
    notifications: {
      gchat: { enabled: true, channel: '#atlas-platform' },
      email: { enabled: true, address: 'platform-team@company.com' },
      cadence: 'weekly',
    },
  },
  {
    workstreamId: 'ws-mobile',
    dataSources: [dataSources[3]],
    writingStyle: 'detailed',
    defaultPrivacy: 'team-only',
    notifications: {
      gchat: { enabled: true, channel: '#atlas-mobile' },
      email: { enabled: false, address: '' },
      cadence: 'weekly',
    },
  },
  {
    workstreamId: 'ws-data',
    dataSources: [dataSources[4]],
    writingStyle: 'bullet-points',
    defaultPrivacy: 'private',
    notifications: {
      gchat: { enabled: true, channel: '#atlas-data' },
      email: { enabled: true, address: 'data-team@company.com' },
      cadence: 'biweekly',
    },
  },
  {
    workstreamId: 'ws-design',
    dataSources: [dataSources[5]],
    writingStyle: 'concise',
    defaultPrivacy: 'public',
    notifications: {
      gchat: { enabled: true, channel: '#atlas-design' },
      email: { enabled: false, address: '' },
      cadence: 'weekly',
    },
  },
];

// ── Distribution Channels ────────────────────────────────

export const distributionChannels: DistributionChannel[] = [
  { id: 'ch-1', type: 'gchat', name: '#atlas-updates', enabled: true },
  { id: 'ch-2', type: 'email', name: 'atlas-team@company.com', enabled: true },
  { id: 'ch-3', type: 'gchat', name: '#eng-leadership', enabled: false },
  { id: 'ch-4', type: 'email', name: 'eng-all@company.com', enabled: false },
];
