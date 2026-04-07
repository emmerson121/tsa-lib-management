const mongoose = require('mongoose');

const LibrarianInfo = new mongoose.Schema({
    title: {type: String, required: true},
    staffId: {type: String, unique: true},
    createdAt: {type: Date, default: Date.now}
});

module.exports = mongoose.model("libraryAttendant", LibrarianInfo)