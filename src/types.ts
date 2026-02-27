export type WorkstreamStatus = 'on-track' | 'at-risk' | 'off-track';
export type UpdateStatus = 'draft' | 'review' | 'published';
export type DecisionStatus = 'proposed' | 'discussing' | 'decided' | 'revisited';
export type DataSourceType = 'dashboard' | 'meeting-notes' | 'chat';
export type DataSourcePrivacy = 'public' | 'team-only' | 'private';
export type EventType = 'decision' | 'milestone' | 'blocker' | 'risk';
export type Trend = 'up' | 'flat' | 'down';
export type UserRole = 'workstream-lead' | 'program-lead';
export type WritingStyle = 'concise' | 'detailed' | 'bullet-points';
export type Cadence = 'daily' | 'weekly' | 'biweekly' | 'custom';

export interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

export interface DataSource {
  id: string;
  type: DataSourceType;
  name: string;
  url: string;
  lastSync: string;
  status: 'connected' | 'syncing' | 'error';
  privacyLevel: DataSourcePrivacy;
}

export interface Update {
  id: string;
  workstreamId: string;
  content: string;
  status: UpdateStatus;
  createdAt: string;
  syncWindow: { from: string; to: string };
  sourceIds: string[];
  author: string;
}

export interface ProgramUpdate {
  id: string;
  includedUpdateIds: string[];
  content: string;
  status: UpdateStatus;
  createdAt: string;
  distributionChannels: string[];
}

export interface TimelineEvent {
  id: string;
  date: string;
  type: EventType;
  title: string;
  description: string;
  workstreamId: string;
  comments: Comment[];
}

export interface Decision {
  id: string;
  title: string;
  status: DecisionStatus;
  decision: string;
  rationale: string;
  alternatives: string[];
  decisionMakers: string[];
  relatedWorkstreamIds: string[];
  comments: Comment[];
  createdAt: string;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  unit: string;
  trend: Trend;
  workstreamIds?: string[];
}

export interface Workstream {
  id: string;
  name: string;
  lead: string;
  status: WorkstreamStatus;
  description: string;
}

export interface Notification {
  id: string;
  type: EventType | 'update';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  workstreamId?: string;
}

export interface WorkstreamDependency {
  fromId: string;
  toId: string;
}

export interface ProgramMilestone {
  id: string;
  title: string;
  targetDate: string;
  status: 'upcoming' | 'completed' | 'missed';
}

export interface TeamMember {
  id: string;
  name: string;
  role: UserRole | 'stakeholder';
  workstreamId?: string;
}

export interface ProgramConfig {
  id: string;
  name: string;
  description: string;
  privacy: 'public' | 'team-only';
  archiveShareable: boolean;
}

export interface WorkstreamConfig {
  workstreamId: string;
  dataSources: DataSource[];
  writingStyle: WritingStyle;
  defaultPrivacy: DataSourcePrivacy;
  notifications: {
    gchat: { enabled: boolean; channel: string };
    email: { enabled: boolean; address: string };
    cadence: Cadence;
  };
}

export interface DistributionChannel {
  id: string;
  type: 'gchat' | 'email';
  name: string;
  enabled: boolean;
}

export type DeliverableStatus = 'not-started' | 'in-progress' | 'completed' | 'blocked';

export interface Deliverable {
  id: string;
  workstreamId: string;
  title: string;
  startDate: string;
  endDate: string;
  status: DeliverableStatus;
  progress: number;
  assignee?: string;
}
