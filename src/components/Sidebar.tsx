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
import { tokens } from '../design-system';
import { Avatar } from '../design-system/Avatar';
import { useCurrentUser, MockUser } from '../hooks/useCurrentUser';
import { useState } from 'react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Summary' },
  { to: '/config', icon: Settings, label: 'Config' },
  { to: '/admin', icon: Shield, label: 'Admin', requiredRole: 'program-lead' as const },
  { to: '/decisions', icon: GitBranch, label: 'Decisions' },
  { to: '/archive', icon: Archive, label: 'Archive' },
];

export function Sidebar() {
  const { currentUser, setCurrentUser, users } = useCurrentUser();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <aside
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 'var(--sidebar-width)',
        height: '100vh',
        background: tokens.color.bgPrimary,
        borderRight: `1px solid ${tokens.color.borderSubtle}`,
        display: 'flex',
        flexDirection: 'column',
        zIndex: 10,
      }}
    >
      <div
        style={{
          padding: `${tokens.space.xl} ${tokens.space.lg}`,
          borderBottom: `1px solid ${tokens.color.borderSubtle}`,
        }}
      >
        <h1
          style={{
            fontSize: tokens.fontSize.xl,
            fontWeight: tokens.fontWeight.bold,
            color: tokens.color.interactivePrimary,
            margin: 0,
          }}
        >
          Cascade
        </h1>
        <span style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary }}>
          Program Updates
        </span>
      </div>

      <nav style={{ flex: 1, padding: `${tokens.space.sm} ${tokens.space.sm}` }}>
        {navItems.map((item) => {
          if (item.requiredRole && currentUser.role !== item.requiredRole) {
            return null;
          }
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: tokens.space.md,
                padding: `${tokens.space.sm} ${tokens.space.md}`,
                borderRadius: tokens.radius.md,
                color: isActive ? tokens.color.interactivePrimary : tokens.color.textSecondary,
                background: isActive ? tokens.color.bgSelected : 'transparent',
                fontWeight: isActive ? tokens.fontWeight.semibold : tokens.fontWeight.normal,
                fontSize: tokens.fontSize.sm,
                textDecoration: 'none',
                transition: `all ${tokens.transition.fast}`,
                marginBottom: tokens.space.xxs,
              })}
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div
        style={{
          padding: tokens.space.md,
          borderTop: `1px solid ${tokens.color.borderSubtle}`,
          position: 'relative',
        }}
      >
        <button
          onClick={() => setUserMenuOpen(!userMenuOpen)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: tokens.space.sm,
            width: '100%',
            padding: tokens.space.sm,
            border: 'none',
            background: userMenuOpen ? tokens.color.bgTertiary : 'transparent',
            borderRadius: tokens.radius.md,
            cursor: 'pointer',
            transition: `background ${tokens.transition.fast}`,
          }}
        >
          <Avatar name={currentUser.name} size={28} />
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div
              style={{
                fontSize: tokens.fontSize.sm,
                fontWeight: tokens.fontWeight.medium,
                color: tokens.color.textPrimary,
                lineHeight: 1.2,
              }}
            >
              {currentUser.name}
            </div>
            <div
              style={{
                fontSize: tokens.fontSize.xs,
                color: tokens.color.textTertiary,
                textTransform: 'capitalize',
              }}
            >
              {currentUser.role.replace('-', ' ')}
            </div>
          </div>
          <ChevronDown size={14} style={{ color: tokens.color.textTertiary }} />
        </button>

        {userMenuOpen && (
          <div
            style={{
              position: 'absolute',
              bottom: '100%',
              left: tokens.space.sm,
              right: tokens.space.sm,
              background: tokens.color.bgPrimary,
              border: `1px solid ${tokens.color.borderDefault}`,
              borderRadius: tokens.radius.md,
              boxShadow: tokens.shadow.lg,
              padding: tokens.space.xs,
              marginBottom: tokens.space.xs,
            }}
          >
            <div
              style={{
                padding: `${tokens.space.xs} ${tokens.space.sm}`,
                fontSize: tokens.fontSize.xs,
                color: tokens.color.textTertiary,
                fontWeight: tokens.fontWeight.medium,
                display: 'flex',
                alignItems: 'center',
                gap: tokens.space.xs,
              }}
            >
              <UserCircle size={12} />
              Switch persona
            </div>
            {users.map((user: MockUser) => (
              <button
                key={user.id}
                onClick={() => {
                  setCurrentUser(user);
                  setUserMenuOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: tokens.space.sm,
                  width: '100%',
                  padding: `${tokens.space.sm} ${tokens.space.sm}`,
                  border: 'none',
                  background:
                    user.id === currentUser.id ? tokens.color.bgSelected : 'transparent',
                  borderRadius: tokens.radius.sm,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <Avatar name={user.name} size={24} />
                <div>
                  <div
                    style={{
                      fontSize: tokens.fontSize.sm,
                      color: tokens.color.textPrimary,
                    }}
                  >
                    {user.name}
                  </div>
                  <div
                    style={{
                      fontSize: tokens.fontSize.xs,
                      color: tokens.color.textTertiary,
                      textTransform: 'capitalize',
                    }}
                  >
                    {user.role.replace('-', ' ')}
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
