import {
  Workstream,
  WorkstreamConfig,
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
  DistributionChannel,
} from '../types';

// ===== Workstreams =====
export const workstreams: Workstream[] = [
  {
    id: 'ws-platform',
    name: 'Platform',
    lead: 'Alex Chen',
    status: 'on-track',
    description: 'Core platform infrastructure and API modernization',
  },
  {
    id: 'ws-mobile',
    name: 'Mobile',
    lead: 'Jordan Rivera',
    status: 'at-risk',
    description: 'Mobile app redesign and cross-platform support',
  },
  {
    id: 'ws-data',
    name: 'Data Pipeline',
    lead: 'Priya Patel',
    status: 'on-track',
    description: 'Data ingestion, processing, and analytics pipeline',
  },
  {
    id: 'ws-design',
    name: 'Design System',
    lead: 'Marcus Thompson',
    status: 'off-track',
    description: 'Unified design system and component library',
  },
];

// ===== Data Sources =====
export const dataSources: DataSource[] = [
  {
    id: 'ds-1',
    type: 'dashboard',
    name: 'Platform Metrics Dashboard',
    url: 'https://metrics.internal/platform',
    lastSync: '2026-02-25T10:30:00Z',
    status: 'connected',
    privacyLevel: 'team-only',
  },
  {
    id: 'ds-2',
    type: 'meeting-notes',
    name: 'Weekly Platform Standup',
    url: 'https://docs.internal/platform-standup',
    lastSync: '2026-02-24T15:00:00Z',
    status: 'connected',
    privacyLevel: 'public',
  },
  {
    id: 'ds-3',
    type: 'chat',
    name: '#mobile-dev Channel',
    url: 'https://chat.internal/mobile-dev',
    lastSync: '2026-02-25T09:00:00Z',
    status: 'syncing',
    privacyLevel: 'team-only',
  },
  {
    id: 'ds-4',
    type: 'dashboard',
    name: 'Mobile App Analytics',
    url: 'https://analytics.internal/mobile',
    lastSync: '2026-02-25T08:00:00Z',
    status: 'connected',
    privacyLevel: 'public',
  },
  {
    id: 'ds-5',
    type: 'meeting-notes',
    name: 'Data Pipeline Design Reviews',
    url: 'https://docs.internal/data-reviews',
    lastSync: '2026-02-23T14:00:00Z',
    status: 'error',
    privacyLevel: 'private',
  },
  {
    id: 'ds-6',
    type: 'chat',
    name: '#design-system-dev Channel',
    url: 'https://chat.internal/design-system',
    lastSync: '2026-02-25T11:00:00Z',
    status: 'connected',
    privacyLevel: 'public',
  },
];

// ===== Workstream Configs =====
export const workstreamConfigs: WorkstreamConfig[] = [
  {
    workstreamId: 'ws-platform',
    dataSources: [dataSources[0], dataSources[1]],
    writingStyle: 'concise',
    defaultPrivacy: 'team-only',
    notifications: {
      gchat: { enabled: true, channel: '#platform-updates' },
      email: { enabled: false, address: '' },
      cadence: 'weekly',
    },
  },
  {
    workstreamId: 'ws-mobile',
    dataSources: [dataSources[2], dataSources[3]],
    writingStyle: 'detailed',
    defaultPrivacy: 'public',
    notifications: {
      gchat: { enabled: true, channel: '#mobile-updates' },
      email: { enabled: true, address: 'mobile-team@company.com' },
      cadence: 'weekly',
    },
  },
  {
    workstreamId: 'ws-data',
    dataSources: [dataSources[4]],
    writingStyle: 'bullet-points',
    defaultPrivacy: 'private',
    notifications: {
      gchat: { enabled: true, channel: '#data-pipeline' },
      email: { enabled: false, address: '' },
      cadence: 'biweekly',
    },
  },
  {
    workstreamId: 'ws-design',
    dataSources: [dataSources[5]],
    writingStyle: 'concise',
    defaultPrivacy: 'public',
    notifications: {
      gchat: { enabled: false, channel: '' },
      email: { enabled: true, address: 'design-leads@company.com' },
      cadence: 'weekly',
    },
  },
];

// ===== Updates =====
export const updates: Update[] = [
  {
    id: 'upd-1',
    workstreamId: 'ws-platform',
    content: 'API v3 migration completed for 80% of endpoints. Performance benchmarks show 2x improvement in response times. Remaining endpoints scheduled for next sprint.',
    status: 'published',
    createdAt: '2026-02-24T16:00:00Z',
    syncWindow: { from: '2026-02-17', to: '2026-02-24' },
    sourceIds: ['ds-1', 'ds-2'],
    author: 'Alex Chen',
  },
  {
    id: 'upd-2',
    workstreamId: 'ws-mobile',
    content: 'React Native migration is 60% complete but encountering performance issues with the new navigation stack. Investigating alternative approaches.',
    status: 'published',
    createdAt: '2026-02-24T14:00:00Z',
    syncWindow: { from: '2026-02-17', to: '2026-02-24' },
    sourceIds: ['ds-3', 'ds-4'],
    author: 'Jordan Rivera',
  },
  {
    id: 'upd-3',
    workstreamId: 'ws-data',
    content: 'New streaming pipeline deployed to staging. Processing 10M events/day with 99.9% reliability. Load testing begins next week.',
    status: 'published',
    createdAt: '2026-02-23T11:00:00Z',
    syncWindow: { from: '2026-02-17', to: '2026-02-23' },
    sourceIds: ['ds-5'],
    author: 'Priya Patel',
  },
  {
    id: 'upd-4',
    workstreamId: 'ws-design',
    content: 'Component audit revealed 47 duplicate components across codebases. Consolidation plan drafted. Token system finalized but implementation blocked on platform API changes.',
    status: 'published',
    createdAt: '2026-02-24T09:00:00Z',
    syncWindow: { from: '2026-02-17', to: '2026-02-24' },
    sourceIds: ['ds-6'],
    author: 'Marcus Thompson',
  },
  {
    id: 'upd-5',
    workstreamId: 'ws-platform',
    content: 'Authentication service migrated to new SSO provider. Zero downtime deployment achieved. Rollback plan tested successfully.',
    status: 'published',
    createdAt: '2026-02-17T16:00:00Z',
    syncWindow: { from: '2026-02-10', to: '2026-02-17' },
    sourceIds: ['ds-1'],
    author: 'Alex Chen',
  },
  {
    id: 'upd-6',
    workstreamId: 'ws-mobile',
    content: 'iOS app crash rate reduced from 2.1% to 0.8%. Android build pipeline optimized — CI/CD times reduced by 40%.',
    status: 'published',
    createdAt: '2026-02-17T14:00:00Z',
    syncWindow: { from: '2026-02-10', to: '2026-02-17' },
    sourceIds: ['ds-4'],
    author: 'Jordan Rivera',
  },
  {
    id: 'upd-7',
    workstreamId: 'ws-data',
    content: 'Schema registry v2 deployed. Backward compatibility validated across all consumers. Documentation updated.',
    status: 'draft',
    createdAt: '2026-02-25T10:00:00Z',
    syncWindow: { from: '2026-02-24', to: '2026-02-25' },
    sourceIds: ['ds-5'],
    author: 'Priya Patel',
  },
  {
    id: 'upd-8',
    workstreamId: 'ws-design',
    content: 'Figma-to-code pipeline prototype completed. Generating 85% accurate React components from design files.',
    status: 'review',
    createdAt: '2026-02-25T08:00:00Z',
    syncWindow: { from: '2026-02-24', to: '2026-02-25' },
    sourceIds: ['ds-6'],
    author: 'Marcus Thompson',
  },
];

// ===== Program Updates =====
export const programUpdates: ProgramUpdate[] = [
  {
    id: 'pu-1',
    includedUpdateIds: ['upd-1', 'upd-2', 'upd-3', 'upd-4'],
    content: 'Project Atlas made significant progress this week. Platform API migration is on track with 80% completion. Mobile is encountering some performance challenges but the team is actively investigating solutions. Data Pipeline achieved a major milestone with 99.9% reliability in staging. Design System consolidation plan is ready but blocked on platform changes.',
    status: 'published',
    createdAt: '2026-02-24T17:00:00Z',
    distributionChannels: ['#project-atlas', 'atlas-stakeholders@company.com'],
  },
  {
    id: 'pu-2',
    includedUpdateIds: ['upd-5', 'upd-6'],
    content: 'Good week for Project Atlas. Platform successfully migrated auth with zero downtime. Mobile app stability improved significantly with crash rate down to 0.8%. Teams are well-positioned for the upcoming beta milestone.',
    status: 'published',
    createdAt: '2026-02-17T17:00:00Z',
    distributionChannels: ['#project-atlas', 'atlas-stakeholders@company.com'],
  },
  {
    id: 'pu-3',
    includedUpdateIds: [],
    content: 'Project Atlas kick-off complete. All four workstreams have leads assigned and initial data sources connected. First milestone: Beta Launch targeted for March 15.',
    status: 'published',
    createdAt: '2026-01-06T17:00:00Z',
    distributionChannels: ['#project-atlas'],
  },
];

// ===== Timeline Events =====
export const timelineEvents: TimelineEvent[] = [
  {
    id: 'ev-1',
    date: '2026-02-25T10:00:00Z',
    type: 'blocker',
    title: 'Design System blocked on Platform API',
    description: 'Token system implementation requires the new theming API from Platform, which is still in progress.',
    workstreamId: 'ws-design',
    comments: [
      { id: 'c-1', author: 'Marcus Thompson', content: 'Need the theming endpoint by end of week to stay on track.', timestamp: '2026-02-25T10:30:00Z' },
      { id: 'c-2', author: 'Alex Chen', content: 'Working on it — should have the endpoint ready by Thursday.', timestamp: '2026-02-25T11:00:00Z' },
    ],
  },
  {
    id: 'ev-2',
    date: '2026-02-24T14:00:00Z',
    type: 'risk',
    title: 'Mobile navigation performance issues',
    description: 'React Native navigation stack showing 300ms delay on older devices. May impact beta launch timeline.',
    workstreamId: 'ws-mobile',
    comments: [
      { id: 'c-3', author: 'Jordan Rivera', content: 'Exploring native navigation module as fallback.', timestamp: '2026-02-24T15:00:00Z' },
    ],
  },
  {
    id: 'ev-3',
    date: '2026-02-23T16:00:00Z',
    type: 'milestone',
    title: 'Streaming pipeline deployed to staging',
    description: 'New event processing pipeline handles 10M events/day with 99.9% reliability.',
    workstreamId: 'ws-data',
    comments: [],
  },
  {
    id: 'ev-4',
    date: '2026-02-21T09:00:00Z',
    type: 'decision',
    title: 'Adopted GraphQL for new API endpoints',
    description: 'Team decided to use GraphQL for all new Platform API endpoints, with REST maintained for legacy compatibility.',
    workstreamId: 'ws-platform',
    comments: [
      { id: 'c-4', author: 'Sarah Kim', content: 'Good call — this aligns with our long-term API strategy.', timestamp: '2026-02-21T10:00:00Z' },
    ],
  },
  {
    id: 'ev-5',
    date: '2026-02-19T11:00:00Z',
    type: 'milestone',
    title: 'API v3 migration reaches 80%',
    description: '80% of endpoints successfully migrated with 2x performance improvement measured.',
    workstreamId: 'ws-platform',
    comments: [],
  },
  {
    id: 'ev-6',
    date: '2026-02-17T10:00:00Z',
    type: 'milestone',
    title: 'SSO migration completed',
    description: 'Authentication service migrated to new SSO provider with zero downtime.',
    workstreamId: 'ws-platform',
    comments: [
      { id: 'c-5', author: 'Alex Chen', content: 'Rollback plan tested and verified.', timestamp: '2026-02-17T11:00:00Z' },
    ],
  },
  {
    id: 'ev-7',
    date: '2026-02-14T14:00:00Z',
    type: 'risk',
    title: 'Component duplication across codebases',
    description: '47 duplicate components found across 3 codebases. Consolidation will take longer than originally estimated.',
    workstreamId: 'ws-design',
    comments: [
      { id: 'c-6', author: 'Marcus Thompson', content: 'Drafted a consolidation priority list based on usage frequency.', timestamp: '2026-02-14T15:00:00Z' },
      { id: 'c-7', author: 'Sarah Kim', content: 'Let\'s discuss priorities in the next program sync.', timestamp: '2026-02-14T16:00:00Z' },
    ],
  },
  {
    id: 'ev-8',
    date: '2026-02-12T09:00:00Z',
    type: 'blocker',
    title: 'Data pipeline schema incompatibility',
    description: 'Legacy schema format causing 15% data loss during migration. Requires schema registry update.',
    workstreamId: 'ws-data',
    comments: [
      { id: 'c-8', author: 'Priya Patel', content: 'Schema registry v2 will fix this — deploying this week.', timestamp: '2026-02-12T10:00:00Z' },
    ],
  },
  {
    id: 'ev-9',
    date: '2026-02-10T11:00:00Z',
    type: 'milestone',
    title: 'iOS crash rate reduced to 0.8%',
    description: 'Crash rate down from 2.1% after memory leak fixes and null pointer guards.',
    workstreamId: 'ws-mobile',
    comments: [],
  },
  {
    id: 'ev-10',
    date: '2026-02-05T14:00:00Z',
    type: 'decision',
    title: 'React Native over Flutter for mobile',
    description: 'Team decided to continue with React Native after evaluating Flutter prototype. Existing codebase and team expertise were decisive factors.',
    workstreamId: 'ws-mobile',
    comments: [
      { id: 'c-9', author: 'Jordan Rivera', content: 'Flutter prototype showed promise but migration cost was too high.', timestamp: '2026-02-05T15:00:00Z' },
    ],
  },
  {
    id: 'ev-11',
    date: '2026-01-28T10:00:00Z',
    type: 'milestone',
    title: 'Project Atlas kick-off',
    description: 'All four workstreams launched with leads assigned and initial planning complete.',
    workstreamId: 'ws-platform',
    comments: [],
  },
  {
    id: 'ev-12',
    date: '2026-01-15T09:00:00Z',
    type: 'decision',
    title: 'Microservices architecture approved',
    description: 'Architecture review board approved the move from monolith to microservices for the platform layer.',
    workstreamId: 'ws-platform',
    comments: [
      { id: 'c-10', author: 'Alex Chen', content: 'Phase 1 will extract auth and user services.', timestamp: '2026-01-15T10:00:00Z' },
      { id: 'c-11', author: 'Sarah Kim', content: 'Align with the API v3 migration timeline.', timestamp: '2026-01-15T11:00:00Z' },
    ],
  },
];

// ===== Decisions =====
export const decisions: Decision[] = [
  {
    id: 'dec-1',
    title: 'Adopt GraphQL for new API endpoints',
    status: 'decided',
    decision: 'All new Platform API endpoints will use GraphQL. REST endpoints will be maintained for backward compatibility.',
    rationale: 'GraphQL provides better client-side flexibility, reduces over-fetching, and aligns with our mobile-first strategy.',
    alternatives: ['Continue with REST-only', 'gRPC for internal services + REST for external', 'GraphQL federation with Apollo'],
    decisionMakers: ['Alex Chen', 'Sarah Kim'],
    relatedWorkstreamIds: ['ws-platform', 'ws-mobile'],
    comments: [
      { id: 'dc-1', author: 'Jordan Rivera', content: 'This will simplify our mobile data layer significantly.', timestamp: '2026-02-21T12:00:00Z' },
      { id: 'dc-2', author: 'Priya Patel', content: 'Data pipeline will need adapter updates for the new query patterns.', timestamp: '2026-02-21T14:00:00Z' },
    ],
    createdAt: '2026-02-21T09:00:00Z',
  },
  {
    id: 'dec-2',
    title: 'React Native over Flutter for mobile',
    status: 'decided',
    decision: 'Continue mobile development with React Native rather than migrating to Flutter.',
    rationale: 'Team has 3 years of React Native expertise. Migration cost estimated at 4 months. Flutter prototype did not show sufficient performance advantage.',
    alternatives: ['Migrate to Flutter', 'Native iOS + Android', 'Kotlin Multiplatform'],
    decisionMakers: ['Jordan Rivera', 'Sarah Kim'],
    relatedWorkstreamIds: ['ws-mobile'],
    comments: [
      { id: 'dc-3', author: 'Alex Chen', content: 'Agree — code sharing with web through React is a big advantage.', timestamp: '2026-02-05T16:00:00Z' },
    ],
    createdAt: '2026-02-05T14:00:00Z',
  },
  {
    id: 'dec-3',
    title: 'Microservices architecture for Platform',
    status: 'decided',
    decision: 'Migrate from monolith to microservices architecture, starting with auth and user services.',
    rationale: 'Current monolith has scaling bottlenecks. Microservices will allow independent deployment and scaling of critical services.',
    alternatives: ['Modular monolith', 'Serverless functions', 'Event-driven architecture'],
    decisionMakers: ['Alex Chen', 'Sarah Kim'],
    relatedWorkstreamIds: ['ws-platform', 'ws-data'],
    comments: [],
    createdAt: '2026-01-15T09:00:00Z',
  },
  {
    id: 'dec-4',
    title: 'Design token format standardization',
    status: 'discussing',
    decision: '',
    rationale: 'Need a single source of truth for design tokens that works across web, iOS, and Android.',
    alternatives: ['Style Dictionary', 'Figma Tokens plugin + custom transform', 'Custom JSON schema'],
    decisionMakers: ['Marcus Thompson', 'Alex Chen'],
    relatedWorkstreamIds: ['ws-design', 'ws-platform', 'ws-mobile'],
    comments: [
      { id: 'dc-4', author: 'Marcus Thompson', content: 'Style Dictionary has the broadest platform support.', timestamp: '2026-02-20T10:00:00Z' },
      { id: 'dc-5', author: 'Jordan Rivera', content: 'We need native iOS support — Style Dictionary handles this well.', timestamp: '2026-02-20T11:00:00Z' },
      { id: 'dc-6', author: 'Alex Chen', content: 'Let\'s schedule a 30-min review to finalize by end of week.', timestamp: '2026-02-22T09:00:00Z' },
    ],
    createdAt: '2026-02-18T10:00:00Z',
  },
  {
    id: 'dec-5',
    title: 'Data pipeline batch vs streaming processing',
    status: 'proposed',
    decision: '',
    rationale: 'Current batch processing has 6-hour latency. Stakeholders requesting near-real-time analytics.',
    alternatives: ['Apache Kafka Streams', 'Apache Flink', 'AWS Kinesis', 'Hybrid batch + streaming'],
    decisionMakers: ['Priya Patel', 'Sarah Kim'],
    relatedWorkstreamIds: ['ws-data'],
    comments: [
      { id: 'dc-7', author: 'Priya Patel', content: 'Kafka Streams integrates best with our existing infrastructure.', timestamp: '2026-02-24T10:00:00Z' },
    ],
    createdAt: '2026-02-23T09:00:00Z',
  },
  {
    id: 'dec-6',
    title: 'Beta launch scope definition',
    status: 'revisited',
    decision: 'Originally planned full feature parity. Now scoping to core workflows only due to mobile performance issues.',
    rationale: 'Mobile navigation issues will delay full feature set. Core workflows cover 80% of user needs.',
    alternatives: ['Delay beta by 2 weeks', 'Launch without mobile', 'Partial feature set with mobile'],
    decisionMakers: ['Sarah Kim', 'Jordan Rivera', 'Alex Chen'],
    relatedWorkstreamIds: ['ws-platform', 'ws-mobile'],
    comments: [
      { id: 'dc-8', author: 'Sarah Kim', content: 'Let\'s revisit after Jordan\'s investigation of native navigation.', timestamp: '2026-02-25T09:00:00Z' },
    ],
    createdAt: '2026-02-15T14:00:00Z',
  },
];

// ===== Goals =====
export const goals: Goal[] = [
  {
    id: 'g-1',
    name: 'API Migration',
    target: 100,
    current: 80,
    unit: '%',
    trend: 'up',
    workstreamIds: ['ws-platform'],
  },
  {
    id: 'g-2',
    name: 'Mobile Crash Rate',
    target: 0.5,
    current: 0.8,
    unit: '%',
    trend: 'up',
    workstreamIds: ['ws-mobile'],
  },
  {
    id: 'g-3',
    name: 'Pipeline Reliability',
    target: 99.99,
    current: 99.9,
    unit: '%',
    trend: 'up',
    workstreamIds: ['ws-data'],
  },
  {
    id: 'g-4',
    name: 'Component Consolidation',
    target: 47,
    current: 12,
    unit: 'components',
    trend: 'flat',
    workstreamIds: ['ws-design'],
  },
  {
    id: 'g-5',
    name: 'Test Coverage',
    target: 90,
    current: 72,
    unit: '%',
    trend: 'up',
    workstreamIds: ['ws-platform', 'ws-mobile'],
  },
  {
    id: 'g-6',
    name: 'P95 Latency',
    target: 100,
    current: 145,
    unit: 'ms',
    trend: 'up',
    workstreamIds: ['ws-platform', 'ws-data'],
  },
  {
    id: 'g-7',
    name: 'Documentation Coverage',
    target: 100,
    current: 65,
    unit: '%',
    trend: 'flat',
    workstreamIds: ['ws-platform', 'ws-design'],
  },
  {
    id: 'g-8',
    name: 'CI/CD Pipeline Speed',
    target: 10,
    current: 14,
    unit: 'min',
    trend: 'up',
    workstreamIds: ['ws-mobile'],
  },
];

// ===== Program Milestones =====
export const programMilestones: ProgramMilestone[] = [
  {
    id: 'pm-1',
    title: 'Beta Launch',
    targetDate: '2026-03-15',
    status: 'upcoming',
  },
  {
    id: 'pm-2',
    title: 'Architecture Review Complete',
    targetDate: '2026-01-31',
    status: 'completed',
  },
  {
    id: 'pm-3',
    title: 'GA Release',
    targetDate: '2026-04-30',
    status: 'upcoming',
  },
];

// ===== Team Members =====
export const teamMembers: TeamMember[] = [
  { id: 'u1', name: 'Sarah Kim', role: 'program-lead' },
  { id: 'u2', name: 'Alex Chen', role: 'workstream-lead', workstreamId: 'ws-platform' },
  { id: 'u3', name: 'Jordan Rivera', role: 'workstream-lead', workstreamId: 'ws-mobile' },
  { id: 'u4', name: 'Priya Patel', role: 'workstream-lead', workstreamId: 'ws-data' },
  { id: 'u5', name: 'Marcus Thompson', role: 'workstream-lead', workstreamId: 'ws-design' },
  { id: 'u6', name: 'Emily Watson', role: 'stakeholder' },
  { id: 'u7', name: 'David Park', role: 'stakeholder' },
  { id: 'u8', name: 'Lisa Chang', role: 'stakeholder' },
];

// ===== Workstream Dependencies =====
export const workstreamDependencies: WorkstreamDependency[] = [
  { fromId: 'ws-platform', toId: 'ws-mobile' },    // Mobile depends on Platform
  { fromId: 'ws-platform', toId: 'ws-design' },     // Design System depends on Platform API
];

// ===== Program Config =====
export const programConfig: ProgramConfig = {
  id: 'prog-atlas',
  name: 'Project Atlas',
  privacy: 'team-only',
  archiveShareable: true,
};

// ===== Distribution Channels =====
export const distributionChannels: DistributionChannel[] = [
  { id: 'ch-1', type: 'gchat', name: '#project-atlas', enabled: true },
  { id: 'ch-2', type: 'gchat', name: '#atlas-engineering', enabled: true },
  { id: 'ch-3', type: 'email', name: 'atlas-stakeholders@company.com', enabled: true },
  { id: 'ch-4', type: 'email', name: 'eng-all@company.com', enabled: false },
];
