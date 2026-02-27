import { NavLink, Link } from 'react-router-dom';
import {
  Home,
  Activity,
  Settings,
  Shield,
  GitBranch,
  Archive,
  UserCircle,
  ChevronDown,
  ArrowLeft,
} from 'lucide-react';
import { Avatar } from '../design-system/Avatar';
import { useCurrentUser, MockUser } from '../hooks/useCurrentUser';
import { useState } from 'react';

const navItems = [
  { to: '/program/atlas', icon: Home, label: 'Overview' },
  { to: '/program/atlas/activity', icon: Activity, label: 'Activity' },
  { to: '/program/atlas/config', icon: Settings, label: 'Config' },
  { to: '/program/atlas/admin', icon: Shield, label: 'Admin', requiredRole: 'program-lead' as const },
  { to: '/program/atlas/decisions', icon: GitBranch, label: 'Decisions' },
  { to: '/program/atlas/archive', icon: Archive, label: 'Archive' },
];

export function Sidebar() {
  const { currentUser, setCurrentUser, users } = useCurrentUser();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <aside
      aria-label="Main navigation"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 'var(--sidebar-width)',
        height: '100vh',
        background: 'var(--color-bg-primary)',
        borderRight: '1px solid var(--color-border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 10,
      }}
    >
      <div style={{ padding: 'var(--space-xl) var(--space-lg)', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-xs)',
            fontSize: 'var(--font-size-xs)',
            color: 'var(--color-text-tertiary)',
            textDecoration: 'none',
            marginBottom: 'var(--space-sm)',
          }}
        >
          <ArrowLeft size={12} />
          Back to Home
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 700, color: 'var(--color-interactive-primary)', margin: 0 }}>
          Cascade
        </h1>
        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
          Program Updates
        </span>
      </div>

      <nav aria-label="Main navigation" style={{ flex: 1, padding: 'var(--space-sm)' }}>
        {navItems.map((item) => {
          if (item.requiredRole && currentUser.role !== item.requiredRole) return null;
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/program/atlas'}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-md)',
                padding: 'var(--space-sm) var(--space-md)',
                borderRadius: 'var(--radius-md)',
                color: isActive ? 'var(--color-interactive-primary)' : 'var(--color-text-secondary)',
                background: isActive ? 'var(--color-bg-selected)' : 'transparent',
                fontWeight: isActive ? 600 : 400,
                fontSize: 'var(--font-size-sm)',
                textDecoration: 'none',
                transition: 'all var(--transition-fast)',
                marginBottom: 2,
              })}
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div
        style={{ padding: 'var(--space-md)', borderTop: '1px solid var(--color-border-subtle)', position: 'relative' }}
        onKeyDown={(e) => { if (e.key === 'Escape') setUserMenuOpen(false); }}
      >
        <button
          onClick={() => setUserMenuOpen(!userMenuOpen)}
          aria-expanded={userMenuOpen}
          aria-label={`Switch persona, current: ${currentUser.name}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-sm)',
            width: '100%',
            padding: 'var(--space-sm)',
            border: 'none',
            background: userMenuOpen ? 'var(--color-bg-tertiary)' : 'transparent',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
            transition: 'background var(--transition-fast)',
          }}
        >
          <Avatar name={currentUser.name} size={28} />
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--color-text-primary)', lineHeight: 1.2 }}>
              {currentUser.name}
            </div>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', textTransform: 'capitalize' }}>
              {currentUser.role.replace('-', ' ')}
            </div>
          </div>
          <ChevronDown size={14} style={{ color: 'var(--color-text-tertiary)' }} />
        </button>

        {userMenuOpen && (
          <div
            role="menu"
            aria-label="User personas"
            style={{
              bottom: '100%',
              left: 'var(--space-sm)',
              right: 'var(--space-sm)',
              background: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border-default)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              padding: 'var(--space-xs)',
              marginBottom: 'var(--space-xs)',
            }}
          >
            <div style={{ padding: 'var(--space-xs) var(--space-sm)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
              <UserCircle size={12} />
              Switch persona
            </div>
            {users.map((user: MockUser) => (
              <button
                key={user.id}
                role="menuitem"
                onClick={() => { setCurrentUser(user); setUserMenuOpen(false); }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-sm)',
                  width: '100%',
                  padding: 'var(--space-sm)',
                  border: 'none',
                  background: user.id === currentUser.id ? 'var(--color-bg-selected)' : 'transparent',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <Avatar name={user.name} size={24} />
                <div>
                  <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>{user.name}</div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', textTransform: 'capitalize' }}>{user.role.replace('-', ' ')}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
