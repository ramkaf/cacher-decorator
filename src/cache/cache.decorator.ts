import 'reflect-metadata';
import { generateInputHash, parseDurationToMs } from './cache.util';
import { getCache, setCache } from './cache.service';
import { CacheOptions } from './cache.interface';
import { DEFAULT_DURATION } from './cache.contants';

export function Cacher(cacheOptions:CacheOptions) { 
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        const {duration = DEFAULT_DURATION} = cacheOptions
        const ttl = parseDurationToMs(duration)
        descriptor.value = async function (...args: any[]) {
            const functionName = propertyKey
            const className = target.constructor.name
            const cacheKey = generateInputHash(className , functionName , args)
            const cacheObj = getCache(cacheKey)
            if (cacheObj === undefined){
                const result = await originalMethod.apply(this, args);
                setCache(cacheKey , result , ttl)
                return result
            }
            return cacheObj
        };
        return descriptor; 
    }
}