import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
    res.json([
        {
            id: 'mc-001',
            name: 'Concesión Acuícola Reloncaví N°1 (Proxied)',
            owner: 'Mowi Chile S.A.',
            status: 'aprobada',
            area: 42.5,
            purpose: 'Cultivo de Salmón del Atlántico',
            centroid: [-41.62, -72.58],
            coordinates: [
                [-41.60, -72.56], [-41.60, -72.60],
                [-41.64, -72.60], [-41.64, -72.56], [-41.60, -72.56],
            ],
        }
    ]);
});

export default router;
