type CacheItem<T> = {
    data: T;
    timestamp: number;
};

class DataCache {
    private cache: Map<string, CacheItem<any>> = new Map();

    // Get data if it exists and is not older than ttlMs
    get<T>(key: string, ttlMs: number): T | null {
        const item = this.cache.get(key);
        if (!item) return null;

        const now = Date.now();
        if (now - item.timestamp > ttlMs) {
            this.cache.delete(key);
            return null;
        }
        return item.data as T;
    }

    set<T>(key: string, data: T): void {
        this.cache.set(key, {
            data,
            timestamp: Date.now(),
        });
    }

    clear(key: string): void {
        this.cache.delete(key);
    }
}

// Export a singleton instance
export const cache = new DataCache();
