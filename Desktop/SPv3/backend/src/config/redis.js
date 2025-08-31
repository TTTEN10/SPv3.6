const redis = require('redis');

let redisClient;

const connectRedis = async () => {
  try {
    redisClient = redis.createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379',
      socket: {
        reconnectStrategy: (retries) => {
          if (retries > 10) {
            console.error('Redis connection failed after 10 retries');
            return false;
          }
          return Math.min(retries * 100, 3000);
        }
      }
    });

    redisClient.on('error', (err) => {
      console.error('Redis Client Error:', err);
    });

    redisClient.on('connect', () => {
      console.log('Redis Client Connected');
    });

    redisClient.on('ready', () => {
      console.log('Redis Client Ready');
    });

    await redisClient.connect();
    return redisClient;
  } catch (error) {
    console.error('Failed to connect to Redis:', error);
    throw error;
  }
};

const getRedisClient = () => redisClient;

// Cache helpers
const setCache = async (key, value, ttl = 3600) => {
  if (!redisClient) {
    throw new Error('Redis client not initialized');
  }
  return await redisClient.setEx(key, ttl, JSON.stringify(value));
};

const getCache = async (key) => {
  if (!redisClient) {
    throw new Error('Redis client not initialized');
  }
  const value = await redisClient.get(key);
  return value ? JSON.parse(value) : null;
};

const deleteCache = async (key) => {
  if (!redisClient) {
    throw new Error('Redis client not initialized');
  }
  return await redisClient.del(key);
};

const clearCache = async () => {
  if (!redisClient) {
    throw new Error('Redis client not initialized');
  }
  return await redisClient.flushAll();
};

module.exports = {
  connectRedis,
  getRedisClient,
  setCache,
  getCache,
  deleteCache,
  clearCache
};
