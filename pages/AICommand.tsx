import React, { useState, useEffect } from 'react';
import { Camera, Mic, Map as MapIcon, RefreshCw, Zap, Play } from 'lucide-react';
import { generateStrategicIntel } from '../services/geminiService';
import { Alert } from '../types';

interface AICommandProps {
  alerts: Alert[];
}

export const AICommand: React.FC<AICommandProps> = ({ alerts }) => {
  const [intel, setIntel] = useState<string>("Initializing AI subsystems...");
  const [loading, setLoading] = useState(false);

  const fetchIntel = async () => {
    setLoading(true);
    setIntel("Analyzing telemetry patterns and threat vectors...");
    const result = await generateStrategicIntel(alerts);
    setIntel(result);
    setLoading(false);
  };

  useEffect(() => {
    // Auto-fetch on mount if there are alerts
    if (alerts.length > 0) fetchIntel();
  }, [alerts.length]);

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-3xl font-bold text-white flex items-center gap-3">
             <BrainCircuitIcon className="w-8 h-8 text-purple-500" />
             AI Neural Command
           </h2>
           <p className="text-zinc-400 mt-1">Edge Inference & Strategic Analysis</p>
        </div>
        <button 
          onClick={fetchIntel}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all disabled:opacity-50"
        >
          {loading ? <RefreshCw className="w-4 h-4 animate-spin"/> : <Zap className="w-4 h-4" />}
          Generate Strategic Intel
        </button>
      </div>

      {/* Strategic Intelligence Panel (Gemini) */}
      <div className="bg-zinc-900 border border-purple-900/50 rounded-xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Zap className="w-32 h-32 text-purple-500" />
        </div>
        <h3 className="text-lg font-bold text-purple-400 mb-4 font-mono">:: BIO-INTELLIGENCE SUMMARY ::</h3>
        <div className="prose prose-invert max-w-none font-mono text-sm leading-relaxed whitespace-pre-line">
          {intel}
        </div>
      </div>

      {/* Feature Demos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Vision AI */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden group">
          <div className="relative h-48 bg-black">
            <img 
              src="https://picsum.photos/id/1003/400/200" 
              alt="Deer" 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
            />
            {/* Bounding Box Simulation */}
            <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border-2 border-red-500 bg-red-500/10 flex items-start justify-center">
              <span className="bg-red-500 text-white text-[10px] px-1 font-bold">POACHER (CLASS 0) 98%</span>
            </div>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2 text-white font-semibold">
              <Camera className="w-4 h-4 text-blue-400" />
              <span>Edge Vision (YOLOv8)</span>
            </div>
            <p className="text-xs text-zinc-400">
              Camera Trap #42 triggered by motion. Local inference detected human shape with weapon-like object. 
              <span className="text-red-400 block mt-1">Action: Satellite Uplink Initiated.</span>
            </p>
          </div>
        </div>

        {/* Audio AI */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="h-48 bg-zinc-950 relative flex items-center justify-center">
            {/* Spectrogram visual fake */}
            <div className="flex items-end justify-center gap-1 h-24 w-full px-8">
               {[...Array(20)].map((_, i) => (
                 <div 
                   key={i} 
                   className="w-2 bg-amber-500/80 rounded-t-sm animate-pulse"
                   style={{ 
                     height: `${Math.random() * 80 + 20}%`,
                     animationDelay: `${i * 0.1}s` 
                   }}
                 ></div>
               ))}
            </div>
            <div className="absolute bottom-2 right-2 text-[10px] text-amber-500 font-mono">FREQU: 440Hz [CHAINSAW]</div>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2 text-white font-semibold">
              <Mic className="w-4 h-4 text-amber-400" />
              <span>Bioacoustics Triangulation</span>
            </div>
            <p className="text-xs text-zinc-400">
              Acoustic sensors S1, S4, S9 detected mechanical saw signature.
              <span className="text-amber-400 block mt-1">Est. Origin: Sector 4 (Accuracy 94%)</span>
            </p>
          </div>
        </div>

        {/* PAWS Prediction */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="h-48 bg-zinc-950 relative p-4 flex items-center justify-center">
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
             <div className="relative z-10 text-center">
                <div className="text-4xl font-bold text-emerald-500 mb-1">84%</div>
                <div className="text-xs text-zinc-400 uppercase tracking-widest">Risk Probability</div>
                <div className="mt-2 text-sm text-white">Sector 7 (Waterhole)</div>
             </div>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2 text-white font-semibold">
              <MapIcon className="w-4 h-4 text-emerald-400" />
              <span>PAWS Predictive Patrol</span>
            </div>
            <p className="text-xs text-zinc-400">
              Game Theory model suggests high probability of snares in Sector 7 due to full moon cycle.
              <span className="text-emerald-400 block mt-1">Suggested Route: Route Alpha-9</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

function BrainCircuitIcon(props: any) {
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
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
      <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
      <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
      <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
      <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
      <path d="M6 18a4 4 0 0 1-1.938-1.5" />
      <path d="M18 18a4 4 0 0 0 1.938-1.5" />
    </svg>
  )
}
