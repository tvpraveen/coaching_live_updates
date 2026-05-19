const redis = require("redis");

let client = null;

const connectRedis = async () => {
    try {
        client = redis.createClient({
            url: process.env.REDIS_URL,
            socket: {
                connectTimeout: 3000,
                reconnectStrategy: false,
            },
        });

        client.on("error", (err) => {
            console.log("Redis unavailable");
        });

        await client.connect();

        console.log("Redis Connected");
    } catch (err) {
        console.log("Running without Redis");
        client = null;
    }
};

connectRedis();

const getRedisClient = () => client;

module.exports = getRedisClient;