import { Router } from 'express';
import { fetchClimateData } from '../services/climateService.js';
import { cache } from '../utils/cache.js';

const router = Router();
const CACHE_KEY = 'climate_data';
const TTL_MS = 30 * 60 * 1000; // 30 minutos — Open-Meteo updates hourly

router.get('/', async (req, res) => {
    try {
        const cachedData = cache.get(CACHE_KEY, TTL_MS);
        if (cachedData) {
            console.log('[Climate] Replying from cache');
            return res.json(cachedData);
        }

        console.log('[Climate] Fetching fresh data from Open-Meteo...');
        const data = await fetchClimateData();
        cache.set(CACHE_KEY, data);

        res.json(data);
    } catch (err) {
        console.error('[Climate] Route error:', err);
        res.status(500).json({ error: 'Failed to fetch climate data' });
    }
});

export default router;
