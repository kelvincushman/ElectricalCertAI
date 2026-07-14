import React from 'react';
import { NavLink } from 'react-router-dom';
import { Icon } from './common/Icon';
import './Navigation.css';

interface NavItemConfig {
  to: string;
  icon: 'home' | 'file' | 'users' | 'building' | 'robot' | 'microphone' | 'cog' | 'user' | 'question' | 'star';
  label: string;
}

const navGroups: { title: string; items: NavItemConfig[] }[] = [
  {
    title: 'Main',
    items: [
      { to: '/dashboard', icon: 'home', label: 'Dashboard' },
      { to: '/certificate-types', icon: 'file', label: 'New Certificate' },
    ],
  },
  {
    title: 'Manage',
    items: [
      { to: '/clients', icon: 'users', label: 'Clients' },
      { to: '/installations', icon: 'building', label: 'Installations' },
    ],
  },
  {
    title: 'Tools',
    items: [
      { to: '/ask-sparky', icon: 'robot', label: 'Ask Sparky' },
      { to: '/demo', icon: 'microphone', label: 'Voice Assistant' },
    ],
  },
  {
    title: 'Account',
    items: [
      { to: '/settings', icon: 'cog', label: 'Settings' },
      { to: '/my-account', icon: 'user', label: 'My Account' },
      { to: '/support', icon: 'question', label: 'Support' },
      { to: '/subscription', icon: 'star', label: 'Subscription' },
      { to: '/team', icon: 'users', label: 'Team' },
    ],
  },
];

export const Navigation: React.FC = () => {
  return (
    <nav className="main-navigation">
      {navGroups.map((group) => (
        <div key={group.title} className="nav-group">
          <h3>{group.title}</h3>
          {group.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              <Icon icon={item.icon} className="nav-icon" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );
};
