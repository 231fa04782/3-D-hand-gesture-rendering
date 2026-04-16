import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Box, LayoutDashboard, History, Save, Info, Zap, User, LogIn, LogOut, Settings } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { clearAuthToken } from '../lib/api';

export const Navbar = () => {
  const location = useLocation();
  const isAuthPage = ['/login', '/signup'].includes(location.pathname);
  const isDashboard = location.pathname.startsWith('/dashboard') || location.pathname === '/history' || location.pathname === '/saved-models' || location.pathname === '/profile';
  
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isLoggedIn = !!localStorage.getItem('token');

  const handleLogout = () => {
    clearAuthToken();
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  if (isAuthPage) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-panel px-6 py-3 border-white/5">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-neon-cyan to-neon-blue rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Box className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-gradient-cyan-blue">Gesture3D</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/features" label="Features" icon={<Zap className="w-4 h-4" />} />
          <NavLink to="/how-it-works" label="How It Works" icon={<Info className="w-4 h-4" />} />
          <NavLink to="/about" label="About" icon={<User className="w-4 h-4" />} />
        </div>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
               <Link to="/profile" className="flex items-center gap-2 group">
                  <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <User className="w-5 h-5 text-white/50 group-hover:text-neon-cyan transition-colors" />
                  </div>
                  <span className="hidden lg:block text-sm font-medium text-white/70">{user?.name?.split(' ')[0]}</span>
               </Link>
               <button 
                 onClick={handleLogout}
                 className="p-2.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all group"
                 title="Logout"
               >
                 <LogOut className="w-4 h-4" />
               </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                Login
              </Link>
              <Link to="/demo" className="px-5 py-2 rounded-full bg-white/10 border border-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors">
                Try Demo
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, label, icon }: { to: string; label: string; icon: React.ReactNode }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-2 text-sm font-medium transition-colors hover:text-neon-cyan",
        isActive ? "text-neon-cyan" : "text-white/60"
      )}
    >
      {icon}
      {label}
    </Link>
  );
};

export const Sidebar = () => {
  const location = useLocation();

  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { to: '/history', label: 'History', icon: <History className="w-5 h-5" /> },
    { to: '/saved-models', label: 'Saved Models', icon: <Save className="w-5 h-5" /> },
    { to: '/profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
    { to: '/settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="w-64 h-screen fixed left-0 top-0 pt-24 px-4 border-r border-white/5 bg-black/50 backdrop-blur-xl z-40">
      <div className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
              location.pathname === link.to
                ? "bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20"
                : "text-white/50 hover:text-white hover:bg-white/5"
            )}
          >
            <span className={cn("transition-transform group-hover:scale-110", location.pathname === link.to ? "text-neon-cyan" : "text-white/50")}>
              {link.icon}
            </span>
            <span className="font-medium">{link.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};
