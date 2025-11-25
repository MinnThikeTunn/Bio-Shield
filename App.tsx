import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { AICommand } from './pages/AICommand';
import { RangerMobile } from './pages/RangerMobile';
import { BioMap } from './components/Map';
import { UserRole, AnimalProfile, TelemetryData, Alert, DeploymentStats } from './types';
import { ANIMALS, generateMockHistory, INITIAL_ALERTS } from './constants';
import { ThreatDetectionEngine } from './services/threatEngine';

const App = () => {
  const [userRole, setUserRole] = useState<UserRole>(UserRole.ADMIN);
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [telemetry, setTelemetry] = useState<Record<string, TelemetryData>>({});
  const [animalHistories, setAnimalHistories] = useState<Record<string, TelemetryData[]>>({});
  
  // Initialization
  useEffect(() => {
    const initialHistories: Record<string, TelemetryData[]> = {};
    const initialTelemetry: Record<string, TelemetryData> = {};

    ANIMALS.forEach(animal => {
      const history = generateMockHistory(animal);
      initialHistories[animal.animal_id] = history;
      initialTelemetry[animal.animal_id] = history[history.length - 1]; // Last point
    });

    setAnimalHistories(initialHistories);
    setTelemetry(initialTelemetry);
  }, []);

  // Simulation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new movement for each animal
      const newTelemetry: Record<string, TelemetryData> = {};
      const newHistories = { ...animalHistories };
      const newAlerts: Alert[] = [];

      ANIMALS.forEach(animal => {
        const currentData = telemetry[animal.animal_id];
        if (!currentData) return;

        // Random walk logic
        const moveLat = (Math.random() - 0.5) * 0.001; 
        const moveLon = (Math.random() - 0.5) * 0.001;
        
        // Occasional speed spike for panic simulation (1 in 20 chance)
        const isPanic = Math.random() > 0.95;
        const newSpeed = isPanic ? animal.panic_speed_threshold + 5 : Math.random() * 5;

        // Occasional snare simulation (Stop moving, high struggle handled in logic check)
        // For simplicity in this demo, we just rely on random values hitting the threshold eventually 
        // or manual injection (not implemented in UI for brevity)

        const newData: TelemetryData = {
          ...currentData,
          timestamp: new Date(),
          location: {
            lat: currentData.location.lat + moveLat,
            lon: currentData.location.lon + moveLon
          },
          speed_kmh: newSpeed,
          battery_level: Math.max(0, currentData.battery_level - 0.01),
          // Random activity index
          activity_index: Math.random() * 100
        };

        newTelemetry[animal.animal_id] = newData;
        
        // Update history
        if (!newHistories[animal.animal_id]) newHistories[animal.animal_id] = [];
        newHistories[animal.animal_id] = [...newHistories[animal.animal_id].slice(-19), newData]; // Keep last 20

        // Run Threat Engine
        const detectedAlerts = ThreatDetectionEngine.processTelemetry(
          newData,
          animal,
          newHistories[animal.animal_id]
        );
        newAlerts.push(...detectedAlerts);
      });

      setTelemetry(newTelemetry);
      setAnimalHistories(newHistories);
      
      // Add unique new alerts
      if (newAlerts.length > 0) {
        setAlerts(prev => [...prev, ...newAlerts]);
      }

    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [telemetry, animalHistories]);

  // Derived Stats
  const stats: DeploymentStats = {
    activeCollars: ANIMALS.length,
    incidentsToday: alerts.filter(a => a.level !== 'INFO').length,
    batteryLow: Object.values(telemetry).filter((t: TelemetryData) => t.battery_level < 20).length,
    poacherDetections: alerts.filter(a => a.msg.includes("Panic") || a.msg.includes("SNARE")).length
  };

  return (
    <Router>
      <div className="flex h-screen bg-zinc-950 text-zinc-100 font-sans overflow-hidden selection:bg-bio-500 selection:text-black">
        {/* Only show Sidebar if not in purely mobile Ranger mode (conceptually) - though for demo we keep it unless strictly separate route */}
        <Sidebar userRole={userRole} setUserRole={setUserRole} />

        <main className="flex-1 ml-64 p-6 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard stats={stats} alerts={alerts} userRole={userRole} />} />
            <Route 
              path="/map" 
              element={
                <div className="h-[calc(100vh-6rem)]">
                   <div className="mb-4 flex justify-between items-center">
                      <h2 className="text-2xl font-bold">Live Operations Map</h2>
                      <div className="text-sm text-zinc-400">Lat: -2.33 | Lon: 34.83</div>
                   </div>
                   <BioMap userRole={userRole} animals={ANIMALS} telemetry={telemetry} />
                </div>
              } 
            />
            <Route path="/alerts" element={<div className="p-4"><h2 className="text-2xl font-bold mb-4">Threat Log</h2><div className="space-y-2">{alerts.map(a => <div key={a.id} className="p-4 bg-zinc-900 border border-zinc-800 rounded">{a.timestamp.toLocaleTimeString()} - {a.msg}</div>)}</div></div>} />
            <Route path="/ai" element={<AICommand alerts={alerts} />} />
            <Route path="/ranger" element={<div className="h-[calc(100vh-4rem)] rounded-3xl overflow-hidden border-8 border-zinc-800 shadow-2xl max-w-sm mx-auto"><RangerMobile /></div>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;