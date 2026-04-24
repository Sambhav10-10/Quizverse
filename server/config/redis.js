const Redis = require('ioredis');

let redis;

try {
    redis = new Redis(process.env.REDIS_URL || {
        host: process.env.REDIS_HOST || 'localhost',
        port: process.env.REDIS_PORT || 6379,
        password: process.env.REDIS_PASSWORD || undefined,
        retryStrategy: (times) => {
            const delay = Math.min(times * 50, 2000);
            return delay;
        }
    });

    redis.on('error', (err) => {
        console.error('Redis connection error:', err);
    });

    redis.on('connect', () => {
        console.log('Redis connected successfully');
    });
} catch (error) {
    console.error('Redis initialization error:', error);
    redis = null;
}

const cacheGet = async (key) => {
    try {
        if (!redis) return null;
        const data = await redis.get(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Redis get error:', error);
        return null;
    }
};

const cacheSet = async (key, value, ttl = 3600) => {
    try {
        if (!redis) return false;
        await redis.setex(key, ttl, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error('Redis set error:', error);
        return false;
    }
};

const cacheDel = async (key) => {
    try {
        if (!redis) return false;
        await redis.del(key);
        return true;
    } catch (error) {
        console.error('Redis del error:', error);
        return false;
    }
};

const cachePattern = async (pattern) => {
    try {
        if (!redis) return [];
        const keys = await redis.keys(pattern);
        return keys;
    } catch (error) {
        console.error('Redis pattern error:', error);
        return [];
    }
};

const flushPattern = async (pattern) => {
    try {
        if (!redis) return false;
        const keys = await redis.keys(pattern);
        if (keys.length > 0) {
            await redis.del(...keys);
        }
        return true;
    } catch (error) {
        console.error('Redis flush error:', error);
        return false;
    }
};

module.exports = {
    redis,
    cacheGet,
    cacheSet,
    cacheDel,
    cachePattern,
    flushPattern
};
