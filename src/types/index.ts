// ─── Layer Types ───────────────────────────────────────────────────────────────

export type LayerId = 'oceanography' | 'climate' | 'concessions' | 'salmon';

export interface LayerConfig {
    id: LayerId;
    label: string;
    description: string;
    color: string;
    accentColor: string;
}

// ─── Oceanography / Buoy data ──────────────────────────────────────────────────

export interface BuoyStation {
    id: string;
    name: string;
    lat: number;
    lng: number;
    waterTemp: number;       // °C
    windSpeed: number;       // km/h
    windDir: string;         // cardinal
    waveHeight: number;      // m
    salinity: number;        // PSU
    timestamp: string;
    status: 'operational' | 'warning' | 'offline';
}

// ─── Climate / ARClim zones ────────────────────────────────────────────────────

export interface ClimateZone {
    id: string;
    name: string;
    lat: number;
    lng: number;
    // Atmosphere (Open-Meteo weather API)
    ambientTemp: number;      // °C current
    tempMax: number;          // °C daily max
    tempMin: number;          // °C daily min
    precipitation: number;    // mm current hour
    precipitationDay: number; // mm accumulated today
    windSpeed: number;        // km/h
    windDirection: number;    // degrees 0-360
    windDirectionLabel: string; // cardinal (N, NE, SW…)
    humidity?: number;        // % relative humidity
    // Marine (Open-Meteo marine API — only coastal stations)
    waveHeight?: number;      // m
    waveDirection?: number;   // degrees
    wavePeriod?: number;      // s
    swellHeight?: number;     // m
    // Meta
    alert: 'none' | 'marejada' | 'viento' | 'lluvia';
    alertLabel: string;
    timestamp: string;        // ISO8601
    source: 'live' | 'fallback';
}

// ─── Maritime Concessions ──────────────────────────────────────────────────────

export type ConcessionStatus = 'aprobada' | 'en_tramite' | 'caducada';

export interface Concession {
    id: string;
    name: string;
    owner: string;
    status: ConcessionStatus;
    area: number;            // ha
    purpose: string;
    coordinates: [number, number][];  // polygon ring
    centroid: [number, number];
}

// ─── Salmon Production ─────────────────────────────────────────────────────────

export type SalmonSpecies = 'Salmón del Atlántico' | 'Coho' | 'Trucha Arcoíris';
export type SanitaryStatus = 'Sin alertas' | 'Alerta ISA' | 'Alerta BKD' | 'Cuarentena';

export interface SalmonCenter {
    id: string;
    name: string;
    company: string;
    lat: number;
    lng: number;
    species: SalmonSpecies;
    biomass: number;         // toneladas
    fish: number;            // número de peces
    sanitaryStatus: SanitaryStatus;
    lastInspection: string;
    region: string;
}
