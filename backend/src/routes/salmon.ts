import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
    res.json([
        {
            id: 'sp-001',
            name: 'Centro Fiordo Comau BV (Proxied)',
            company: 'Mowi Chile S.A.',
            lat: -42.08,
            lng: -72.50,
            species: 'Salmón del Atlántico',
            biomass: 4820,
            fish: 820000,
            sanitaryStatus: 'Sin alertas',
            lastInspection: '2026-02-15',
            region: 'Los Lagos',
        }
    ]);
});

export default router;
