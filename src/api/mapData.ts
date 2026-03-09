import type {
    BuoyStation,
    ClimateZone,
    Concession,
    SalmonCenter,
} from '../types';



// ─── Layer 1: Oceanography — Buoy stations  ───────────────────────────────────
// Coordinates around Los Lagos, Aysén, Magallanes channels & coastal areas

export async function fetchOceanographyData(): Promise<BuoyStation[]> {
    try {
        const res = await fetch('http://localhost:3001/api/oceanography');
        if (!res.ok) throw new Error('Proxy API Error');
        return await res.json();
    } catch (err) {
        console.error('Error fetching CDOM from proxy:', err);
        return [];
    }
}

// ─── Layer 2: Climate — Open-Meteo real data via backend proxy ────────────────

export async function fetchClimateData(): Promise<ClimateZone[]> {
    try {
        const res = await fetch('http://localhost:3001/api/climate');
        if (!res.ok) throw new Error('Climate API Error');
        return await res.json();
    } catch (err) {
        console.error('Error fetching climate from proxy:', err);
        return [];
    }
}

// ─── Layer 3: Maritime Concessions ──────────────────────────────────────────────

export async function fetchConcessionsData(): Promise<Concession[]> {
    try {
        const res = await fetch('http://localhost:3001/api/concessions');
        if (!res.ok) throw new Error('Concessions API Error');
        return await res.json();
    } catch (err) {
        console.error('Error fetching concessions from proxy:', err);
        return [];
    }
}

// ─── Layer 4: Salmon Production — SERNAPESCA centers ─────────────────────────

export async function fetchSalmonData(): Promise<SalmonCenter[]> {
    try {
        const res = await fetch('http://localhost:3001/api/salmon');
        if (!res.ok) throw new Error('Salmon API Error');
        return await res.json();
    } catch (err) {
        console.error('Error fetching salmon from proxy:', err);
        return [];
    }
}
