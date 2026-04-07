const mongoose = require('mongoose');

const StudentRecord = new mongoose.Schema({
    title: {type: String, required: true},
    email: {type: String, unique: true},
    studentId: {type: String, unique: true},
    createdAt: {type: Date, default: Date.now}

});

module.exports = mongoose.model("student", StudentRecord)