import { AnimalProfile, GeoPoint, TelemetryData, AlertLevel, Alert } from "./types";

// Serengeti-ish coordinates
export const MAP_CENTER: GeoPoint = { lat: -2.3333, lon: 34.8333 };

export const ANIMALS: AnimalProfile[] = [
  {
    animal_id: "ELE-007",
    species: "African Elephant",
    name: "Tusker",
    max_normal_speed: 6.0,
    panic_speed_threshold: 20.0,
    protected_zone_center: MAP_CENTER,
    protected_zone_radius_km: 15.0,
    image: "https://picsum.photos/id/106/400/300"
  },
  {
    animal_id: "RHI-002",
    species: "Black Rhino",
    name: "Kifaru",
    max_normal_speed: 15.0,
    panic_speed_threshold: 45.0,
    protected_zone_center: { lat: -2.4, lon: 34.9 },
    protected_zone_radius_km: 10.0,
    image: "https://picsum.photos/id/1003/400/300"
  },
  {
    animal_id: "TIG-009",
    species: "Leopard", // Changing to leopard for Serengeti context
    name: "Shadow",
    max_normal_speed: 20.0,
    panic_speed_threshold: 50.0,
    protected_zone_center: { lat: -2.25, lon: 34.75 },
    protected_zone_radius_km: 12.0,
    image: "https://picsum.photos/id/1074/400/300"
  }
];

// Helper to generate some history
export const generateMockHistory = (animal: AnimalProfile): TelemetryData[] => {
  const history: TelemetryData[] = [];
  const now = new Date();
  
  // Create 10 points
  for (let i = 0; i < 10; i++) {
    history.push({
      id: `${animal.animal_id}-${i}`,
      animal_id: animal.animal_id,
      timestamp: new Date(now.getTime() - i * 1000 * 60 * 5), // Every 5 mins
      location: { 
        lat: animal.protected_zone_center.lat + (Math.random() - 0.5) * 0.05, 
        lon: animal.protected_zone_center.lon + (Math.random() - 0.5) * 0.05 
      },
      speed_kmh: Math.random() * 5,
      battery_level: 80 + Math.random() * 20,
      activity_index: Math.random() * 50,
      is_collar_secure: true
    });
  }
  return history.reverse(); // Oldest first
};

// Initial Alerts
export const INITIAL_ALERTS: Alert[] = [
  {
    id: "alert-init-1",
    level: AlertLevel.INFO,
    msg: "System Online. All sensors connected.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    resolved: true
  }
];
