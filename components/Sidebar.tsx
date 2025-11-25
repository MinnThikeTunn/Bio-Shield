import React from 'react';
import { UserRole } from '../types';
import { LayoutDashboard, Map as MapIcon, Siren, BrainCircuit, Smartphone, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

interface SidebarProps {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ userRole, setUserRole }) => {
  const location = useLocation();

  const links = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/map', icon: MapIcon, label: 'Live Operations' },
    { to: '/alerts', icon: Siren, label: 'Threats & Alerts' },
    { to: '/ai', icon: BrainCircuit, label: 'AI Command' },
    { to: '/ranger', icon: Smartphone, label: 'Ranger Mode' },
  ];

  return (
    <div className="w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col h-screen fixed left-0 top-0 z-50">
      <div className="p-6 border-b border-zinc-800">
        <div className="flex items-center gap-2 text-bio-500">
          <Shield className="w-8 h-8" />
          <h1 className="text-xl font-bold tracking-tighter text-white">BioShield</h1>
        </div>
        <div className="text-xs text-zinc-500 mt-1 uppercase tracking-widest">v1.0.4 BETA</div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          const Icon = link.icon;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium",
                isActive 
                  ? "bg-bio-900/50 text-bio-500 border border-bio-900" 
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              )}
            >
              <Icon className="w-5 h-5" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
        <div className="text-xs font-semibold text-zinc-500 mb-2 uppercase">Simulate Role (RBAC)</div>
        <select 
          value={userRole}
          onChange={(e) => setUserRole(e.target.value as UserRole)}
          className="w-full bg-zinc-950 border border-zinc-700 text-zinc-300 text-sm rounded px-2 py-2 focus:ring-1 focus:ring-bio-500 outline-none"
        >
          {Object.values(UserRole).map((role) => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
        <div className="mt-3 flex items-center gap-2 text-xs text-zinc-500">
           <div className={`w-2 h-2 rounded-full ${userRole === UserRole.ADMIN ? 'bg-red-500' : 'bg-green-500'}`}></div>
           <span>Access Level: {userRole === UserRole.ADMIN ? 'FULL' : 'OBFUSCATED'}</span>
        </div>
      </div>
    </div>
  );
};

function Shield(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    </svg>
  )
}
