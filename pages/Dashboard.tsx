import React from 'react';
import { Alert, DeploymentStats, UserRole } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, Battery, AlertTriangle, Radio } from 'lucide-react';

interface DashboardProps {
  stats: DeploymentStats;
  alerts: Alert[];
  userRole: UserRole;
}

const data = [
  { name: '00:00', incidents: 0 },
  { name: '04:00', incidents: 1 },
  { name: '08:00', incidents: 3 },
  { name: '12:00', incidents: 2 },
  { name: '16:00', incidents: 5 },
  { name: '20:00', incidents: 4 },
  { name: '24:00', incidents: 2 },
];

export const Dashboard: React.FC<DashboardProps> = ({ stats, alerts, userRole }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white">Operations Center</h2>
          <p className="text-zinc-400">Welcome back, {userRole}.</p>
        </div>
        <div className="text-right">
           <div className="text-sm text-zinc-500 uppercase font-mono">System Status</div>
           <div className="text-green-500 font-bold flex items-center justify-end gap-2">
             <span className="relative flex h-3 w-3">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
             </span>
             ONLINE
           </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Active Collars" 
          value={stats.activeCollars.toString()} 
          icon={Radio} 
          trend="+2 deployed" 
        />
        <StatCard 
          title="Threat Detections" 
          value={stats.poacherDetections.toString()} 
          icon={AlertTriangle} 
          color="text-red-500"
          trend="Last 24h"
        />
        <StatCard 
          title="Avg Battery" 
          value="84%" 
          icon={Battery} 
          trend="Healthy"
        />
        <StatCard 
          title="System Load" 
          value="12ms" 
          icon={Activity} 
          trend="Latency"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-96">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Threat Activity (24h)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorIncidents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#e4e4e7' }}
                />
                <Area type="monotone" dataKey="incidents" stroke="#ef4444" fillOpacity={1} fill="url(#colorIncidents)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Alerts Feed */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 overflow-hidden flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-4">Live Alert Feed</h3>
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
            {alerts.length === 0 && <div className="text-zinc-500 text-sm">No active alerts.</div>}
            {alerts.slice().reverse().map(alert => (
              <div key={alert.id} className={`p-3 rounded-lg border text-sm ${
                alert.level === 'CRITICAL' 
                  ? 'bg-red-950/20 border-red-900 text-red-200' 
                  : 'bg-yellow-950/20 border-yellow-900 text-yellow-200'
              }`}>
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-xs px-1.5 py-0.5 rounded bg-black/40">{alert.level}</span>
                  <span className="text-xs opacity-60">{alert.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
                <p className="leading-snug">{alert.msg}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon: Icon, color = "text-white", trend }: any) => (
  <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-zinc-400">{title}</p>
        <h3 className={`text-2xl font-bold mt-2 ${color}`}>{value}</h3>
      </div>
      <div className="p-2 bg-zinc-800 rounded-lg">
        <Icon className="w-5 h-5 text-zinc-400" />
      </div>
    </div>
    <div className="mt-4 flex items-center text-xs text-zinc-500">
      <span className="text-emerald-500 font-medium mr-1">{trend}</span>
    </div>
  </div>
);
