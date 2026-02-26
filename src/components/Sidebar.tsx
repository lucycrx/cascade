import { useContext, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Settings,
  Shield,
  GitBranch,
  Archive,
  UserCircle,
  ChevronDown,
} from 'lucide-react';
import { UserContext, CurrentUser } from '../App';
import { Avatar } from '../design-system';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Summary' },
  { to: '/config', icon: Settings, label: 'Config' },
  { to: '/admin', icon: Shield, label: 'Admin', requiredRole: 'program-lead' as const },
  { to: '/decisions', icon: GitBranch, label: 'Decisions' },
  { to: '/archive', icon: Archive, label: 'Archive' },
];

const mockUsers: CurrentUser[] = [
  { id: 'u1', name: 'Sarah Kim', role: 'program-lead' },
  { id: 'u2', name: 'Alex Chen', role: 'workstream-lead', workstreamId: 'ws-platform' },
  { id: 'u3', name: 'Jordan Rivera', role: 'workstream-lead', workstreamId: 'ws-mobile' },
];

export function Sidebar() {
  const { currentUser, setCurrentUser } = useContext(UserContext);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">Cascade</h1>
        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
          Program Updates
        </span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          if (item.requiredRole && currentUser.role !== item.requiredRole) return null;
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `sidebar-nav-item${isActive ? ' sidebar-nav-item--active' : ''}`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-user-switcher" style={{ position: 'relative' }}>
        <button
          className="sidebar-user-btn"
          onClick={() => setUserMenuOpen(!userMenuOpen)}
        >
          <Avatar name={currentUser.name} size={28} />
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div className="sidebar-user-name">{currentUser.name}</div>
            <div className="sidebar-user-role" style={{ textTransform: 'capitalize' }}>
              {currentUser.role.replace('-', ' ')}
            </div>
          </div>
          <ChevronDown size={14} style={{ color: 'var(--color-text-tertiary)' }} />
        </button>

        {userMenuOpen && (
          <div className="sidebar-user-dropdown" style={{
            position: 'absolute',
            bottom: '100%',
            left: 0,
            right: 0,
            marginBottom: 'var(--space-xs)',
          }}>
            <div style={{
              padding: 'var(--space-xs) var(--space-sm)',
              fontSize: 'var(--font-size-xs)',
              color: 'var(--color-text-tertiary)',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-xs)',
            }}>
              <UserCircle size={12} />
              Switch persona
            </div>
            {mockUsers.map((user) => (
              <button
                key={user.id}
                className={`sidebar-user-option${user.id === currentUser.id ? ' sidebar-user-option--active' : ''}`}
                onClick={() => { setCurrentUser(user); setUserMenuOpen(false); }}
              >
                <Avatar name={user.name} size={24} />
                <div>
                  <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                    {user.name}
                  </div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', textTransform: 'capitalize' }}>
                    {user.role.replace('-', ' ')}
                    {user.workstreamId && ` \u00B7 ${user.workstreamId.replace('ws-', '')}`}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
