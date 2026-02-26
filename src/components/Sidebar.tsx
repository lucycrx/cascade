import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Settings,
  Shield,
  GitBranch,
  Archive,
} from 'lucide-react';
import { UserContext } from '../App';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Summary' },
  { to: '/config', icon: Settings, label: 'Config' },
  { to: '/admin', icon: Shield, label: 'Admin' },
  { to: '/decisions', icon: GitBranch, label: 'Decisions' },
  { to: '/archive', icon: Archive, label: 'Archive' },
];

export function Sidebar() {
  const { currentUser } = useContext(UserContext);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">Cascade</h1>
      </div>
      <nav className="sidebar-nav">
        {navItems
          .filter((item) => item.to !== '/admin' || currentUser.role === 'program-lead')
          .map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sidebar-nav-item${isActive ? ' sidebar-nav-item--active' : ''}`
              }
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
      </nav>
    </aside>
  );
}
