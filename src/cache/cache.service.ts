//simulate a key value database like redis ,...

import { DEFAULT_DURATION } from "./cache.contants";

const cache = new Map<string, any>(); 

export function setCache(key: string, value: any, ttl = 360000): void {
    const expiry = Date.now() + ttl;
    cache.set(key, { value, expiry });
}

export function getCache(key: string): any | undefined {
    const item = cache.get(key);

    if (!item) {
        return undefined;
    }

    if (Date.now() > item.expiry) {
        cache.delete(key);
        return undefined;
    }
    
    return item.value;
}