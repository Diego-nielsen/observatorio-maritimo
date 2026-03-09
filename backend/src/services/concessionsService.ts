import type { Concession } from '../../../src/types/index.js';

// En un futuro, este archivo podría leer un GeoJSON estático (descargado de DIRECTEMAR)
// o conectarse a una base de datos PostgreSQL/PostGIS.
// Por ahora, simularemos esa lectura con nuestros polígonos predefinidos:

export async function fetchConcessionsData(): Promise<Concession[]> {
    // Simulating database/file read delay
    await new Promise((resolve) => setTimeout(resolve, 300));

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
