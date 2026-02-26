import { createContext, useContext, useState, ReactNode } from 'react';
import { UserRole } from '../types';

export interface MockUser {
  id: string;
  name: string;
  role: UserRole;
  workstreamId?: string;
}

const defaultUsers: MockUser[] = [
  { id: 'u1', name: 'Sarah Kim', role: 'program-lead' },
  { id: 'u2', name: 'Alex Chen', role: 'workstream-lead', workstreamId: 'ws-platform' },
  { id: 'u3', name: 'Jordan Rivera', role: 'workstream-lead', workstreamId: 'ws-mobile' },
  { id: 'u4', name: 'Priya Patel', role: 'workstream-lead', workstreamId: 'ws-data' },
  { id: 'u5', name: 'Marcus Thompson', role: 'workstream-lead', workstreamId: 'ws-design' },
];

interface UserContextValue {
  currentUser: MockUser;
  setCurrentUser: (user: MockUser) => void;
  users: MockUser[];
}

const UserContext = createContext<UserContextValue>({
  currentUser: defaultUsers[0],
  setCurrentUser: () => {},
  users: defaultUsers,
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<MockUser>(defaultUsers[0]);

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, users: defaultUsers }}>
      {children}
    </UserContext.Provider>
  );
}

export function useCurrentUser() {
  return useContext(UserContext);
}
