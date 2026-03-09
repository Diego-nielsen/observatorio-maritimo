import { Router } from 'express';
import { fetchSalmonData } from '../services/salmonService.js';
import { cache } from '../utils/cache.js';

const router = Router();
const CACHE_KEY = 'salmon_data';
const TTL_MS = 12 * 60 * 60 * 1000; // 12 hours caching for salmon data

router.get('/', async (req, res) => {
    try {
        const cachedData = cache.get(CACHE_KEY, TTL_MS);
        if (cachedData) {
            console.log('[Salmon] Replying from cache');
            return res.json(cachedData);
        }

        console.log('[Salmon] Fetching data...');
        const data = await fetchSalmonData();
        cache.set(CACHE_KEY, data);

        res.json(data);
    } catch (err) {
        console.error('[Salmon] Route error:', err);
        res.status(500).json({ error: 'Failed to fetch salmon data' });
    }
});

export default router;
