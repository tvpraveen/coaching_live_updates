const mongoose = require("mongoose");

const feedSchema = new mongoose.Schema(
    {
        title: String,
        message: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("Feed", feedSchema);