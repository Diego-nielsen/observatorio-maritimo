import axios from 'axios';

// ─── Station definitions ──────────────────────────────────────────────────────
interface StationDef {
    id: string;
    name: string;
    lat: number;
    lng: number;
    isCoastal: boolean;
}

// ─── Explicit return type so buildFallback has no circular reference ──────────
interface ClimateZoneData {
    id: string; name: string; lat: number; lng: number;
    ambientTemp: number; tempMax: number; tempMin: number;
    precipitation: number; precipitationDay: number;
    windSpeed: number; windDirection: number; windDirectionLabel: string;
    humidity: number | undefined;
    waveHeight: number | undefined; waveDirection: number | undefined;
    wavePeriod: number | undefined; swellHeight: number | undefined;
    alert: 'none' | 'marejada' | 'viento' | 'lluvia';
    alertLabel: string; timestamp: string;
    source: 'live' | 'fallback';
}

// ─── Fallback defaults per station ───────────────────────────────────────────
interface FallbackEntry {
    ambientTemp: number; windSpeed: number;
    precipitation: number; precipitationDay: number;
    waveHeight?: number; swellHeight?: number;
}

const STATIONS: StationDef[] = [
    { id: 'cl-001', name: 'Puerto Montt', lat: -41.47, lng: -72.94, isCoastal: true },
    { id: 'cl-002', name: 'Chiloé (Castro)', lat: -42.48, lng: -73.76, isCoastal: true },
    { id: 'cl-003', name: 'Coyhaique', lat: -45.57, lng: -72.07, isCoastal: false },
    { id: 'cl-004', name: 'Canal Messier', lat: -48.03, lng: -74.56, isCoastal: true },
    { id: 'cl-005', name: 'Punta Arenas', lat: -53.16, lng: -70.91, isCoastal: true },
    { id: 'cl-006', name: 'Lago General Carrera', lat: -46.55, lng: -72.06, isCoastal: false },
];

// ─── Degree → Cardinal ────────────────────────────────────────────────────────
function degToCardinal(deg: number): string {
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'];
    return dirs[Math.round(deg / 22.5) % 16];
}

// ─── Alert classifier ─────────────────────────────────────────────────────────
function classifyAlert(
    windSpeed: number,
    precipitation: number,
    waveHeight: number | undefined
): { alert: 'none' | 'marejada' | 'viento' | 'lluvia'; alertLabel: string } {
    // Marejada: waves > 2.5 m (coastal)
    if (waveHeight !== undefined && waveHeight >= 2.5) {
        return { alert: 'marejada', alertLabel: `⚠ Alerta Marejada (${waveHeight.toFixed(1)} m)` };
    }
    // Viento: wind > 60 km/h
    if (windSpeed >= 60) {
        return { alert: 'viento', alertLabel: `⚠ Viento Fuerte (${windSpeed.toFixed(0)} km/h)` };
    }
    // Lluvia intensa: > 5 mm/h or > 20 mm day
    if (precipitation >= 5) {
        return { alert: 'lluvia', alertLabel: `⚠ Lluvia Intensa (${precipitation.toFixed(1)} mm/h)` };
    }
    return { alert: 'none', alertLabel: 'Sin alertas activas' };
}

// ─── Open-Meteo Weather API ───────────────────────────────────────────────────
async function fetchWeather(station: StationDef) {
    const params = new URLSearchParams({
        latitude: String(station.lat),
        longitude: String(station.lng),
        current: [
            'temperature_2m',
            'precipitation',
            'wind_speed_10m',
            'wind_direction_10m',
            'relative_humidity_2m',
        ].join(','),
        daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
        timezone: 'America/Santiago',
        forecast_days: '1',
    });

    const { data } = await axios.get(`https://api.open-meteo.com/v1/forecast?${params}`, { timeout: 8000 });
    return data;
}

// ─── Open-Meteo Marine API ────────────────────────────────────────────────────
async function fetchMarine(station: StationDef) {
    const params = new URLSearchParams({
        latitude: String(station.lat),
        longitude: String(station.lng),
        current: 'wave_height,wave_direction,wave_period,swell_wave_height',
        timezone: 'America/Santiago',
    });

    const { data } = await axios.get(`https://marine-api.open-meteo.com/v1/marine?${params}`, { timeout: 8000 });
    return data;
}

// ─── Build ClimateZone from API responses ─────────────────────────────────────
async function buildZone(station: StationDef) {
    try {
        // Fire weather + (optionally) marine in parallel
        const promises: [Promise<any>, Promise<any> | null] = [
            fetchWeather(station),
            station.isCoastal ? fetchMarine(station) : Promise.resolve(null),
        ];
        const [weather, marine] = await Promise.all(promises);

        const cur = weather.current;
        const daily = weather.daily;

        const waveHeight: number | undefined = marine?.current?.wave_height ?? undefined;
        const waveDir: number | undefined = marine?.current?.wave_direction ?? undefined;
        const wavePeriod: number | undefined = marine?.current?.wave_period ?? undefined;
        const swellH: number | undefined = marine?.current?.swell_wave_height ?? undefined;

        const windSpeed = cur.wind_speed_10m as number;
        const precipitation = cur.precipitation as number;
        const { alert, alertLabel } = classifyAlert(windSpeed, precipitation, waveHeight);

        return {
            id: station.id,
            name: station.name,
            lat: station.lat,
            lng: station.lng,
            // Atmosphere
            ambientTemp: Math.round(cur.temperature_2m * 10) / 10,
            tempMax: Math.round((daily.temperature_2m_max[0] ?? cur.temperature_2m) * 10) / 10,
            tempMin: Math.round((daily.temperature_2m_min[0] ?? cur.temperature_2m) * 10) / 10,
            precipitation: Math.round(precipitation * 10) / 10,
            precipitationDay: Math.round((daily.precipitation_sum[0] ?? 0) * 10) / 10,
            windSpeed: Math.round(windSpeed * 10) / 10,
            windDirection: cur.wind_direction_10m as number,
            windDirectionLabel: degToCardinal(cur.wind_direction_10m as number),
            humidity: cur.relative_humidity_2m as number | undefined,
            // Marine (coastal only)
            waveHeight,
            waveDirection: waveDir,
            wavePeriod,
            swellHeight: swellH,
            // Meta
            alert,
            alertLabel,
            timestamp: cur.time as string,
            source: 'live' as const,
        };

    } catch (err: any) {
        console.error(`[Climate] Failed ${station.name}:`, err.message);
        // Return a sensible fallback so the zone still appears on the map
        return buildFallback(station);
    }
}

// ─── Fallback data (used when API call fails) ─────────────────────────────────
function buildFallback(station: StationDef): ClimateZoneData {
    const FALLBACKS: Record<string, FallbackEntry> = {
        'cl-001': { ambientTemp: 13.2, windSpeed: 22, precipitation: 0.3, precipitationDay: 2.4 },
        'cl-002': { ambientTemp: 11.8, windSpeed: 18, precipitation: 0.8, precipitationDay: 7.2 },
        'cl-003': { ambientTemp: 9.5, windSpeed: 14, precipitation: 0.1, precipitationDay: 0.4 },
        'cl-004': { ambientTemp: 7.8, windSpeed: 45, precipitation: 1.2, precipitationDay: 9.8, waveHeight: 2.1, swellHeight: 1.8 },
        'cl-005': { ambientTemp: 5.3, windSpeed: 72, precipitation: 0.2, precipitationDay: 1.2, waveHeight: 1.4, swellHeight: 1.0 },
        'cl-006': { ambientTemp: 10.2, windSpeed: 38, precipitation: 0.0, precipitationDay: 0.2 },
    };
    const f: FallbackEntry = FALLBACKS[station.id] ?? { ambientTemp: 10, windSpeed: 15, precipitation: 0, precipitationDay: 0 };
    const { alert, alertLabel } = classifyAlert(f.windSpeed, f.precipitation, f.waveHeight);

    return {
        id: station.id,
        name: station.name,
        lat: station.lat,
        lng: station.lng,
        ambientTemp: f.ambientTemp,
        tempMax: f.ambientTemp + 4,
        tempMin: f.ambientTemp - 3,
        precipitation: f.precipitation,
        precipitationDay: f.precipitationDay,
        windSpeed: f.windSpeed,
        windDirection: 225,
        windDirectionLabel: 'SO',
        humidity: undefined,
        waveHeight: f.waveHeight,
        waveDirection: undefined,
        wavePeriod: undefined,
        swellHeight: f.swellHeight,
        alert,
        alertLabel,
        timestamp: new Date().toISOString(),
        source: 'fallback',
    };
}

// ─── Public export ────────────────────────────────────────────────────────────
export async function fetchClimateData() {
    console.log('[Climate] Fetching data for', STATIONS.length, 'stations from Open-Meteo…');
    // Fire all stations in parallel — each has its own try/catch
    const results = await Promise.all(STATIONS.map(buildZone));
    const live = results.filter((r) => r.source === 'live').length;
    console.log(`[Climate] Done — ${live}/${STATIONS.length} stations live`);
    return results;
}
