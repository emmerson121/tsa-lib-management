const mongoose = require('mongoose');
require('./author');
require('./student');
require('./librarian');

const BookInfo = new mongoose.Schema({
    title: {type: String, required: true},

    isbn: {type: String, unique: true}, 

    authors: [{type: mongoose.Schema.Types.ObjectId, ref: "author"}],

    status: {type: String, enum: ["IN", "OUT"], default: "IN"},

    borrowedBy: {type: mongoose.Schema.Types.ObjectId, ref: "student"},

    issuedBy: {type: mongoose.Schema.Types.ObjectId, ref: "libraryAttendant"},

    returnDate: {type: Date, default: null},

},{timestamps: true});

module.exports = mongoose.model("book", BookInfo);