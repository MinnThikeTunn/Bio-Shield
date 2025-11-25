import React, { useState } from 'react';
import { Camera, MapPin, Send, AlertTriangle, CheckCircle } from 'lucide-react';

export const RangerMobile = () => {
  const [offlineQueue, setOfflineQueue] = useState<number>(0);
  const [status, setStatus] = useState<'idle' | 'logging' | 'success'>('idle');

  const handleLogIncident = () => {
    setStatus('logging');
    setTimeout(() => {
      setOfflineQueue(prev => prev + 1);
      setStatus('success');
      setTimeout(() => setStatus('idle'), 2000);
    }, 800);
  };

  return (
    <div className="max-w-md mx-auto h-full bg-zinc-950 border-x border-zinc-800 flex flex-col relative">
      {/* Mobile Header */}
      <div className="bg-zinc-900 p-4 flex justify-between items-center border-b border-zinc-800">
        <h2 className="text-lg font-bold text-white">Ranger Riko</h2>
        <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <span className="text-xs text-red-400 font-mono">OFFLINE MODE</span>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="flex-1 bg-zinc-800 relative opacity-50 grayscale">
         <div className="absolute inset-0 flex items-center justify-center flex-col text-zinc-400">
            <MapPin className="w-12 h-12 mb-2" />
            <span className="text-sm">Cached Map Sector 4</span>
         </div>
      </div>

      {/* Action Sheet */}
      <div className="bg-zinc-900 p-6 rounded-t-3xl border-t border-zinc-700 -mt-6 relative z-10">
        <div className="flex justify-between items-center mb-6">
           <h3 className="font-bold text-white">Quick Actions</h3>
           {offlineQueue > 0 && (
             <span className="text-xs bg-blue-900 text-blue-200 px-2 py-1 rounded-full">
               {offlineQueue} Pending Sync
             </span>
           )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={handleLogIncident}
            className="flex flex-col items-center justify-center p-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl border border-zinc-700 transition-colors"
          >
            <Camera className="w-6 h-6 text-purple-400 mb-2" />
            <span className="text-sm text-zinc-300">Log Photo</span>
          </button>
          
          <button 
            onClick={handleLogIncident}
            className="flex flex-col items-center justify-center p-4 bg-red-900/20 hover:bg-red-900/30 rounded-xl border border-red-900/50 transition-colors"
          >
            <AlertTriangle className="w-6 h-6 text-red-500 mb-2" />
            <span className="text-sm text-red-200">Report Snare</span>
          </button>
        </div>

        <button className="w-full mt-6 bg-bio-700 hover:bg-bio-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-green-900/20">
           <Send className="w-4 h-4" />
           Sync with HQ
        </button>
      </div>

      {/* Success Toast */}
      {status === 'success' && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 backdrop-blur text-white px-6 py-4 rounded-xl flex items-center gap-3 animate-in fade-in zoom-in">
          <CheckCircle className="w-6 h-6 text-green-500" />
          <div>
            <div className="font-bold">Incident Logged</div>
            <div className="text-xs text-zinc-400">Saved to local storage</div>
          </div>
        </div>
      )}
    </div>
  );
};
