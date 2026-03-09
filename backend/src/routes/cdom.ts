import { Router } from 'express';
import { fetchCdomData } from '../services/cdomService.js';
import { cache } from '../utils/cache.js';

const router = Router();
const CACHE_KEY = 'cdom_data';
const TTL_MS = 15 * 60 * 1000; // 15 minutos en caché

router.get('/', async (req, res) => {
    try {
        const cachedData = cache.get(CACHE_KEY, TTL_MS);
        if (cachedData) {
            console.log('[CDOM] Replying from cache');
            return res.json(cachedData);
        }

        console.log('[CDOM] Fetching fresh data...');
        const data = await fetchCdomData();
        cache.set(CACHE_KEY, data);

        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch CDOM data' });
    }
});

export default router;
