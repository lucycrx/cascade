import { MockUser } from '../hooks/useCurrentUser';

export const mockUsers: MockUser[] = [
  { id: 'u1', name: 'Sarah Kim', role: 'program-lead' },
  { id: 'u2', name: 'Alex Chen', role: 'workstream-lead', workstreamId: 'ws-platform' },
  { id: 'u3', name: 'Jordan Rivera', role: 'workstream-lead', workstreamId: 'ws-mobile' },
  { id: 'u4', name: 'Priya Patel', role: 'workstream-lead', workstreamId: 'ws-data' },
  { id: 'u5', name: 'Marcus Thompson', role: 'workstream-lead', workstreamId: 'ws-design' },
];
