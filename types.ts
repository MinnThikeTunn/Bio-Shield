// Data Models based on businessLogic.txt and TRD

export enum UserRole {
  ADMIN = "Ops Officer",
  SCIENTIST = "Scientist",
  RANGER = "Ranger"
}

export enum AlertLevel {
  INFO = "INFO",
  WARNING = "WARNING",
  CRITICAL = "CRITICAL"
}

export interface GeoPoint {
  lat: number;
  lon: number;
}

export interface AnimalProfile {
  animal_id: string;
  species: string;
  name: string;
  max_normal_speed: number;
  panic_speed_threshold: number;
  protected_zone_center: GeoPoint;
  protected_zone_radius_km: number;
  image: string;
}

export interface TelemetryData {
  id: string;
  animal_id: string;
  timestamp: Date;
  location: GeoPoint;
  speed_kmh: number;
  battery_level: number;
  activity_index: number; // 0-100
  is_collar_secure: boolean;
}

export interface Alert {
  id: string;
  level: AlertLevel;
  msg: string;
  timestamp: Date;
  animal_id?: string;
  location?: GeoPoint;
  resolved: boolean;
}

export interface DeploymentStats {
  activeCollars: number;
  incidentsToday: number;
  batteryLow: number;
  poacherDetections: number;
}
