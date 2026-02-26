import { UserRole } from '../types';

export interface UserPersona {
  id: string;
  name: string;
  role: UserRole;
  workstreamId?: string;
}

export const users: UserPersona[] = [
  { id: 'u1', name: 'Sarah Kim', role: 'program-lead' },
  { id: 'u2', name: 'Alex Chen', role: 'workstream-lead', workstreamId: 'ws-platform' },
  { id: 'u3', name: 'Maria Garcia', role: 'workstream-lead', workstreamId: 'ws-mobile' },
  { id: 'u4', name: 'James Liu', role: 'workstream-lead', workstreamId: 'ws-data' },
  { id: 'u5', name: 'Priya Patel', role: 'workstream-lead', workstreamId: 'ws-design' },
];
