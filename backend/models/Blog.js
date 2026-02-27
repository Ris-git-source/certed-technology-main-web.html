const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    excerpt: {
        type: String,
        required: true
    },
    featuredImage: {
        type: String
    },
    readTime: {
        type: Number
    },
    views: {
        type: Number,
        default: 0
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    category: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model("Blog", blogSchema);