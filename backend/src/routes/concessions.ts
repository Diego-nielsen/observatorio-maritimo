import { Router } from 'express';
import { fetchConcessionsData } from '../services/concessionsService.js';
import { cache } from '../utils/cache.js';

const router = Router();
const CACHE_KEY = 'concessions_data';
const TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (concessions don't update frequently)

router.get('/', async (req, res) => {
    try {
        const cachedData = cache.get(CACHE_KEY, TTL_MS);
        if (cachedData) {
            console.log('[Concessions] Replying from cache');
            return res.json(cachedData);
        }

        console.log('[Concessions] Fetching data...');
        const data = await fetchConcessionsData();
        cache.set(CACHE_KEY, data);

        res.json(data);
    } catch (err) {
        console.error('[Concessions] Route error:', err);
        res.status(500).json({ error: 'Failed to fetch concessions data' });
    }
});

export default router;
