const LibrarianInfo = require('../models/librarian');

// get all librarians
exports.getLibrarians = async (req, res) => {
    try {
        const librarians = await LibrarianInfo.find();
        res.status(200).json(librarians);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// create a librarian
exports.createLibrarian = async (req, res) => {
    try {
        const { title, staffId } = req.body;

        const newLibrarian = new LibrarianInfo({
            title,
            staffId
        });

        const savedLibrarian = await newLibrarian.save();
        res.status(201).json(savedLibrarian);

    } catch (error) {

        // Handle duplicate staffId
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Staff ID already exists'
            });
        }

        res.status(500).json({ error: error.message });
    }
};

