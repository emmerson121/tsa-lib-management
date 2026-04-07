const mongoose = require('mongoose');

const AuthorInfo = new mongoose.Schema({
    title: {type: String, required: true},
    bio: {type: String},
    createdAt: {type: Date, default: Date.now},
});

module.exports = mongoose.model("author", AuthorInfo)