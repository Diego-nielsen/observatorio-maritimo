import type {
    BuoyStation,
    ClimateZone,
    Concession,
    SalmonCenter,
} from '../types';

// Simulates network delay
const delay = (ms = 600) => new Promise<void>((r) => setTimeout(r, ms));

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

// ─── Layer 3: Maritime Concessions — DIRECTEMAR GeoJSON Polygons ──────────────

export async function fetchConcessionsData(): Promise<Concession[]> {
    await delay(800);
    return [
        {
            id: 'mc-001',
            name: 'Concesión Acuícola Reloncaví N°1',
            owner: 'Mowi Chile S.A.',
            status: 'aprobada',
            area: 42.5,
            purpose: 'Cultivo de Salmón del Atlántico',
            centroid: [-41.62, -72.58],
            coordinates: [
                [-41.60, -72.56], [-41.60, -72.60],
                [-41.64, -72.60], [-41.64, -72.56], [-41.60, -72.56],
            ],
        },
        {
            id: 'mc-002',
            name: 'Concesión Mitilicultivo Chiloé Sur',
            owner: 'Pesquera Landes Ltda.',
            status: 'aprobada',
            area: 18.3,
            purpose: 'Cultivo de Mitílidos (Chorito)',
            centroid: [-43.10, -73.62],
            coordinates: [
                [-43.08, -73.60], [-43.08, -73.65],
                [-43.12, -73.65], [-43.12, -73.60], [-43.08, -73.60],
            ],
        },
        {
            id: 'mc-003',
            name: 'Concesión Canal Dalcahue — Trámite',
            owner: 'Inversiones Sur Austral SpA',
            status: 'en_tramite',
            area: 31.1,
            purpose: 'Cultivo de Trucha Arcoíris',
            centroid: [-42.38, -72.92],
            coordinates: [
                [-42.36, -72.90], [-42.36, -72.95],
                [-42.40, -72.95], [-42.40, -72.90], [-42.36, -72.90],
            ],
        },
        {
            id: 'mc-004',
            name: 'Concesión Fiordo Comau Norte',
            owner: 'Blumar S.A.',
            status: 'aprobada',
            area: 55.0,
            purpose: 'Cultivo de Salmón del Atlántico',
            centroid: [-42.09, -72.48],
            coordinates: [
                [-42.07, -72.46], [-42.07, -72.51],
                [-42.12, -72.51], [-42.12, -72.46], [-42.07, -72.46],
            ],
        },
        {
            id: 'mc-005',
            name: 'Concesión Aysén Canal Puyuhuapi',
            owner: 'Cermaq Chile S.A.',
            status: 'aprobada',
            area: 68.4,
            purpose: 'Cultivo de Coho',
            centroid: [-44.42, -72.60],
            coordinates: [
                [-44.40, -72.57], [-44.40, -72.63],
                [-44.45, -72.63], [-44.45, -72.57], [-44.40, -72.57],
            ],
        },
        {
            id: 'mc-006',
            name: 'Concesión Seno Reloncaví Caducada',
            owner: 'Ex-Acuícola del Sur Ltda.',
            status: 'caducada',
            area: 22.7,
            purpose: 'Cultivo de Ostiones',
            centroid: [-41.75, -72.80],
            coordinates: [
                [-41.73, -72.78], [-41.73, -72.83],
                [-41.77, -72.83], [-41.77, -72.78], [-41.73, -72.78],
            ],
        },
        {
            id: 'mc-007',
            name: 'Concesión Fiordo Aysén Sur — Trámite',
            owner: 'Nova Austral S.A.',
            status: 'en_tramite',
            area: 48.9,
            purpose: 'Cultivo de Salmón del Atlántico',
            centroid: [-45.52, -73.12],
            coordinates: [
                [-45.50, -73.10], [-45.50, -73.15],
                [-45.55, -73.15], [-45.55, -73.10], [-45.50, -73.10],
            ],
        },
    ];
}

// ─── Layer 4: Salmon Production — SERNAPESCA centers ─────────────────────────

export async function fetchSalmonData(): Promise<SalmonCenter[]> {
    await delay(650);
    return [
        {
            id: 'sp-001',
            name: 'Centro Fiordo Comau BV',
            company: 'Mowi Chile S.A.',
            lat: -42.08,
            lng: -72.50,
            species: 'Salmón del Atlántico',
            biomass: 4820,
            fish: 820000,
            sanitaryStatus: 'Sin alertas',
            lastInspection: '2026-02-15',
            region: 'Los Lagos',
        },
        {
            id: 'sp-002',
            name: 'Centro Río Puelo',
            company: 'Blumar S.A.',
            lat: -41.66,
            lng: -72.30,
            species: 'Coho',
            biomass: 2350,
            fish: 480000,
            sanitaryStatus: 'Sin alertas',
            lastInspection: '2026-02-20',
            region: 'Los Lagos',
        },
        {
            id: 'sp-003',
            name: 'Centro Isla Lemuy Norte',
            company: 'AquaChile S.A.',
            lat: -42.50,
            lng: -73.59,
            species: 'Salmón del Atlántico',
            biomass: 6130,
            fish: 1050000,
            sanitaryStatus: 'Alerta ISA',
            lastInspection: '2026-03-01',
            region: 'Los Lagos',
        },
        {
            id: 'sp-004',
            name: 'Centro Canal Dalcahue 02',
            company: 'Cermaq Chile S.A.',
            lat: -42.38,
            lng: -73.12,
            species: 'Trucha Arcoíris',
            biomass: 1870,
            fish: 310000,
            sanitaryStatus: 'Sin alertas',
            lastInspection: '2026-02-10',
            region: 'Los Lagos',
        },
        {
            id: 'sp-005',
            name: 'Centro Bahía Tic Toc',
            company: 'Multiexport Foods S.A.',
            lat: -43.91,
            lng: -73.04,
            species: 'Salmón del Atlántico',
            biomass: 3450,
            fish: 590000,
            sanitaryStatus: 'Alerta BKD',
            lastInspection: '2026-02-25',
            region: 'Los Lagos',
        },
        {
            id: 'sp-006',
            name: 'Centro Canal Puyuhuapi A',
            company: 'Cermaq Chile S.A.',
            lat: -44.48,
            lng: -72.65,
            species: 'Coho',
            biomass: 2780,
            fish: 510000,
            sanitaryStatus: 'Sin alertas',
            lastInspection: '2026-03-05',
            region: 'Aysén',
        },
        {
            id: 'sp-007',
            name: 'Centro Fiordo Cupquelan',
            company: 'Nova Austral S.A.',
            lat: -44.82,
            lng: -73.22,
            species: 'Salmón del Atlántico',
            biomass: 5200,
            fish: 890000,
            sanitaryStatus: 'Cuarentena',
            lastInspection: '2026-03-07',
            region: 'Aysén',
        },
        {
            id: 'sp-008',
            name: 'Centro Estuario Quitralco',
            company: 'Blumar S.A.',
            lat: -45.68,
            lng: -73.58,
            species: 'Salmón del Atlántico',
            biomass: 4110,
            fish: 700000,
            sanitaryStatus: 'Sin alertas',
            lastInspection: '2026-02-28',
            region: 'Aysén',
        },
        {
            id: 'sp-009',
            name: 'Centro Bahía Yates',
            company: 'AquaChile S.A.',
            lat: -45.20,
            lng: -73.30,
            species: 'Trucha Arcoíris',
            biomass: 1540,
            fish: 260000,
            sanitaryStatus: 'Sin alertas',
            lastInspection: '2026-03-03',
            region: 'Aysén',
        },
        {
            id: 'sp-010',
            name: 'Centro Seno Skyring',
            company: 'Nova Austral S.A.',
            lat: -52.58,
            lng: -71.72,
            species: 'Salmón del Atlántico',
            biomass: 3690,
            fish: 630000,
            sanitaryStatus: 'Sin alertas',
            lastInspection: '2026-02-18',
            region: 'Magallanes',
        },
        {
            id: 'sp-011',
            name: 'Centro Estrecho Whiteside',
            company: 'Nova Austral S.A.',
            lat: -54.20,
            lng: -71.30,
            species: 'Salmón del Atlántico',
            biomass: 2980,
            fish: 510000,
            sanitaryStatus: 'Sin alertas',
            lastInspection: '2026-02-12',
            region: 'Magallanes',
        },
        {
            id: 'sp-012',
            name: 'Centro Canal Smyth Norte',
            company: 'Multiexport Foods S.A.',
            lat: -48.53,
            lng: -74.80,
            species: 'Coho',
            biomass: 1920,
            fish: 340000,
            sanitaryStatus: 'Alerta ISA',
            lastInspection: '2026-03-06',
            region: 'Magallanes',
        },
    ];
}
