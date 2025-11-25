import { Alert, AlertLevel, AnimalProfile, GeoPoint, TelemetryData } from "../types";

// --- 2. The Business Logic Engine (Ported from Python) ---

export class ThreatDetectionEngine {
  
  // Haversine distance in km
  public static haversineDistance(pt1: GeoPoint, pt2: GeoPoint): number {
    const R = 6371; // Earth radius in km
    const dLat = (pt2.lat - pt1.lat) * (Math.PI / 180);
    const dLon = (pt2.lon - pt1.lon) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(pt1.lat * (Math.PI / 180)) *
        Math.cos(pt2.lat * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  // --- LOGIC 1: Human-Wildlife Conflict (Geofencing) ---
  public static checkGeofence(data: TelemetryData, profile: AnimalProfile): Alert | null {
    const distFromCenter = this.haversineDistance(
      data.location,
      profile.protected_zone_center
    );

    if (distFromCenter > profile.protected_zone_radius_km) {
      return {
        id: crypto.randomUUID(),
        level: AlertLevel.WARNING,
        msg: `Geofence Breach: ${profile.species} ${profile.name} (${profile.animal_id}) has left the protected zone. Potential conflict with local villages.`,
        timestamp: new Date(),
        animal_id: profile.animal_id,
        location: data.location,
        resolved: false
      };
    }
    return null;
  }

  // --- LOGIC 2: Poaching Pursuit (Speed Anomalies) ---
  public static checkPanicRunning(data: TelemetryData, profile: AnimalProfile): Alert | null {
    if (data.speed_kmh > profile.panic_speed_threshold) {
      return {
        id: crypto.randomUUID(),
        level: AlertLevel.CRITICAL,
        msg: `Panic Behavior: ${profile.species} running at ${data.speed_kmh.toFixed(1)}km/h. Possible pursuit in progress.`,
        timestamp: new Date(),
        animal_id: profile.animal_id,
        location: data.location,
        resolved: false
      };
    }
    return null;
  }

  // --- LOGIC 3: Snare Trap Detection (The 'Struggle-then-Stop' Pattern) ---
  public static detectSnareTrap(recentHistory: TelemetryData[]): Alert | null {
    if (recentHistory.length < 5) return null;

    const midPoint = Math.floor(recentHistory.length / 2);
    const earlierPhase = recentHistory.slice(0, midPoint);
    const currentPhase = recentHistory.slice(midPoint);

    const avgActivityEarlier =
      earlierPhase.reduce((sum, d) => sum + d.activity_index, 0) / earlierPhase.length;
    const avgActivityNow =
      currentPhase.reduce((sum, d) => sum + d.activity_index, 0) / currentPhase.length;

    const startLoc = recentHistory[0].location;
    const endLoc = recentHistory[recentHistory.length - 1].location;
    const displacementKm = this.haversineDistance(startLoc, endLoc);

    // Logic: High struggle earlier (>80) + Low movement now (<10) + No GPS displacement
    if (avgActivityEarlier > 80 && avgActivityNow < 10 && displacementKm < 0.05) {
      return {
        id: crypto.randomUUID(),
        level: AlertLevel.CRITICAL,
        msg: "Potential SNARE TRAP: High struggle followed by immobility in static location.",
        timestamp: new Date(),
        animal_id: recentHistory[0].animal_id,
        location: endLoc,
        resolved: false
      };
    }
    return null;
  }

  // --- LOGIC 4: Device Tampering ---
  public static checkDeviceHealth(data: TelemetryData): Alert | null {
    if (!data.is_collar_secure) {
      return {
        id: crypto.randomUUID(),
        level: AlertLevel.CRITICAL,
        msg: "TAMPER ALERT: Collar circuit broken. Device likely removed by force.",
        timestamp: new Date(),
        animal_id: data.animal_id,
        location: data.location,
        resolved: false
      };
    }
    return null;
  }

  // --- MAIN PROCESSING LOOP ---
  public static processTelemetry(
    dataPacket: TelemetryData,
    profile: AnimalProfile,
    history: TelemetryData[]
  ): Alert[] {
    const alerts: Alert[] = [];

    const geoAlert = this.checkGeofence(dataPacket, profile);
    if (geoAlert) alerts.push(geoAlert);

    const panicAlert = this.checkPanicRunning(dataPacket, profile);
    if (panicAlert) alerts.push(panicAlert);

    const snareAlert = this.detectSnareTrap(history);
    if (snareAlert) alerts.push(snareAlert);

    const secAlert = this.checkDeviceHealth(dataPacket);
    if (secAlert) alerts.push(secAlert);

    return alerts;
  }
}
