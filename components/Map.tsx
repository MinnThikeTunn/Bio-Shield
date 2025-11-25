import React, { useMemo } from 'react';
import { AnimalProfile, TelemetryData, UserRole } from '../types';
import { MAP_CENTER } from '../constants';
import { MapPin, AlertCircle, Shield } from 'lucide-react';

interface MapProps {
  userRole: UserRole;
  animals: AnimalProfile[];
  telemetry: Record<string, TelemetryData>;
}

export const BioMap: React.FC<MapProps> = ({ userRole, animals, telemetry }) => {
  // SVG Map Implementation to avoid complex Leaflet deps in preview
  // 1 degree lat approx 111km. Map shows ~40x40km area.
  
  const scale = 8000; // Pixels per degree
  
  const project = (lat: number, lon: number) => {
    const x = (lon - MAP_CENTER.lon) * scale + 400; // Center X (800w)
    const y = (MAP_CENTER.lat - lat) * scale + 300; // Center Y (600h)
    return { x, y };
  };

  const isAdmin = userRole === UserRole.ADMIN;

  return (
    <div className="relative w-full h-full bg-zinc-900 overflow-hidden rounded-xl border border-zinc-700 shadow-2xl">
      {/* Grid Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2b6e52" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Map Content */}
      <svg className="w-full h-full">
        {animals.map((animal) => {
          const data = telemetry[animal.animal_id];
          if (!data) return null;

          const { x, y } = project(data.location.lat, data.location.lon);
          const isSafe = data.speed_kmh < animal.panic_speed_threshold;

          // Render Geofence (Only visible to admin/scientist)
          if (userRole !== UserRole.RANGER) {
            // Radius approximation
            const rPx = animal.protected_zone_radius_km * (scale / 111);
            const { x: cx, y: cy } = project(animal.protected_zone_center.lat, animal.protected_zone_center.lon);
            
            return (
              <g key={`zone-${animal.animal_id}`}>
                <circle 
                  cx={cx} cy={cy} r={rPx} 
                  fill="none" stroke="#2b6e52" strokeWidth="2" strokeDasharray="5,5" 
                  className="opacity-50"
                />
              </g>
            );
          }
          return null;
        })}

        {animals.map((animal) => {
          const data = telemetry[animal.animal_id];
          if (!data) return null;

          const { x, y } = project(data.location.lat, data.location.lon);
          const isSafe = data.speed_kmh < animal.panic_speed_threshold;

          if (isAdmin) {
             // Admin sees exact location
             return (
               <g key={animal.animal_id} className="transition-all duration-1000 ease-linear">
                 <circle cx={x} cy={y} r="6" fill={isSafe ? "#4ade80" : "#ef4444"} className="animate-pulse"/>
                 <circle cx={x} cy={y} r="20" fill={isSafe ? "#4ade80" : "#ef4444"} fillOpacity="0.2"/>
                 <text x={x + 10} y={y} fill="white" fontSize="10" className="font-mono">
                   {animal.name} ({animal.species})
                 </text>
                 <text x={x + 10} y={y + 12} fill="#a1a1aa" fontSize="9" className="font-mono">
                   {data.speed_kmh.toFixed(1)} km/h
                 </text>
               </g>
             );
          } else {
            // OBFUSCATION (FR-03): Heatmap / Large Area
            return (
              <g key={animal.animal_id}>
                {/* 2km radius fuzziness */}
                <circle 
                  cx={x} cy={y} 
                  r="60" 
                  fill={isSafe ? "url(#gradSafe)" : "url(#gradDanger)"} 
                  fillOpacity="0.6"
                  className="animate-pulse"
                />
              </g>
            );
          }
        })}
        
        <defs>
          <radialGradient id="gradSafe" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gradDanger" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      {/* Legend / Overlay */}
      <div className="absolute top-4 right-4 bg-zinc-900/90 border border-zinc-700 p-4 rounded-lg backdrop-blur-sm">
        <h3 className="text-xs font-bold uppercase text-zinc-400 mb-2">Live Tracking</h3>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-xs">Normal Activity</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-xs">Threat Detected</span>
        </div>
        {!isAdmin && (
           <div className="mt-2 text-[10px] text-zinc-500 italic border-t border-zinc-700 pt-2">
             <Shield className="w-3 h-3 inline mr-1"/>
             Coordinates Obfuscated
           </div>
        )}
      </div>
    </div>
  );
};
