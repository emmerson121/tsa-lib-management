const StudentInfo = require('../models/student');

//get all students
exports.getStudents = async (req, res) => {
    try {
        const students = await StudentInfo.find();
        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//get a single student
exports.getStudent = async (req, res) => {
    try {
        const student = await StudentInfo.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.status(200).json(student);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// create student
exports.createStudent = async (req, res) => {
    try {
        const { title, email, studentId } = req.body;

        const newStudent = new StudentInfo({
            title,
            email,
            studentId
        });

        const savedStudent = await newStudent.save();
        res.status(201).json(savedStudent);

    } catch (error) {
        // Handle duplicate errors (email or studentId)
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Email or Student ID already exists'
            });
        }

        res.status(500).json({ error: error.message });
    }
};