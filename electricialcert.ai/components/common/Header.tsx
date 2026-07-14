
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Icon } from './Icon';

interface HeaderProps {
    onHomeClick: () => void;
    onLogout: () => void;
    userEmail?: string | null;
    onMenuToggle?: () => void;
}

interface NavItem {
    label: string;
    path: string;
    icon: string;
}

const navItems: NavItem[] = [
    { label: 'Dashboard', path: '/dashboard', icon: 'home' },
    { label: 'New Certificate', path: '/certificate-types', icon: 'file' },
    { label: 'Clients', path: '/clients', icon: 'users' },
    { label: 'Installations', path: '/installations', icon: 'building' },
    { label: 'Ask Sparky', path: '/ask-sparky', icon: 'bolt' },
    { label: 'Voice Assistant', path: '/demo', icon: 'microphone' },
    { label: 'Settings', path: '/settings', icon: 'cog' },
    { label: 'My Account', path: '/my-account', icon: 'user' },
    { label: 'Subscription', path: '/subscription', icon: 'star' },
    { label: 'Team', path: '/team', icon: 'users' },
    { label: 'Support', path: '/support', icon: 'question' },
];

export const Header: React.FC<HeaderProps> = ({ onHomeClick, onLogout, userEmail, onMenuToggle }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
    // Also call parent's menu toggle if provided (for mobile sidebar in layout)
    if (onMenuToggle) {
      onMenuToggle();
    }
  };

  return (
    <>
      <header className="w-full p-4 bg-white sticky top-0 z-40 border-b border-emerald-100 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center lg:max-w-none">
          {/* Hamburger Menu Button - Mobile/Tablet Only (hidden on lg desktop) */}
          <button
            onClick={handleMenuToggle}
            className="mr-3 p-2 rounded-lg hover:bg-emerald-50 transition-colors lg:hidden"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Logo */}
          <div onClick={onHomeClick} className="flex items-center space-x-3 cursor-pointer group">
              <Icon icon="bolt" className="w-8 h-8 text-emerald-500 group-hover:text-emerald-600 transition-colors" />
              <h1 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-emerald-600 transition-colors">ElectricalCert.ai</h1>
          </div>

          {/* Right Side Actions */}
          <div className="ml-auto flex items-center gap-2 md:gap-4">
              {userEmail && (
                  <span className="text-sm text-gray-600 hidden lg:block">{userEmail}</span>
              )}
              <button
                  onClick={onLogout}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  aria-label="Logout"
              >
                  <Icon icon="logout" className="w-5 h-5 text-emerald-500" />
                  <span className="hidden sm:block">Logout</span>
              </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer - Hidden on lg screens where persistent sidebar exists */}
      {isMenuOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Drawer */}
          <nav className="fixed top-[73px] left-0 w-72 max-w-[80vw] h-[calc(100vh-73px)] bg-white z-30 shadow-xl overflow-y-auto lg:hidden">
            <div className="p-4">
              {userEmail && (
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <p className="text-sm text-gray-500">Signed in as</p>
                  <p className="text-sm font-medium text-gray-800 truncate">{userEmail}</p>
                </div>
              )}

              <ul className="space-y-1">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <li key={item.path}>
                      <button
                        onClick={() => handleNavClick(item.path)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-700 font-medium'
                            : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-600'
                        }`}
                      >
                        <Icon icon={item.icon} className={`w-5 h-5 ${isActive ? 'text-emerald-600' : 'text-emerald-500'}`} />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        </>
      )}
    </>
  );
};
