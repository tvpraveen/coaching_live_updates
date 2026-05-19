const Feed = require("../models/Feed");
const getRedisClient = require("../config/redis");

let io;

const setSocketInstance = (socketIo) => {
    io = socketIo;
};

const getFeeds = async (req, res) => {
    try {
        const redisClient = getRedisClient();

        let cachedFeeds = null;

        if (redisClient?.isOpen) {
            cachedFeeds = await redisClient.get("feeds");
        }

        if (cachedFeeds) {
            return res.json({
                source: "redis-cache",
                data: JSON.parse(cachedFeeds),
            });
        }

        const feeds = await Feed.find().sort({ createdAt: -1 });

        if (redisClient?.isOpen) {
            await redisClient.setEx(
                "feeds",
                60,
                JSON.stringify(feeds)
            );
        }

        res.json({
            source: "mongodb",
            data: feeds,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const createFeed = async (req, res) => {
    try {
        const { title, message } = req.body;

        const newFeed = await Feed.create({
            title,
            message,
        });

        // clear cache
        const redisClient = getRedisClient();

        if (redisClient?.isOpen) {
            await redisClient.del("feeds");
        }

        // realtime event
        io.emit("new-feed", newFeed);

        res.status(201).json(newFeed);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getFeeds,
    createFeed,
    setSocketInstance,
};