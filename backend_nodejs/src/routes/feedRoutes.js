const express = require("express");

const router = express.Router();

const {
    getFeeds,
    createFeed,
} = require("../controllers/feedController");

router.get("/", getFeeds);

router.post("/", createFeed);

module.exports = router;