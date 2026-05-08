require('dotenv').config();
const express = require('express');
const connectToDB = require('./database/db');
const authRoutes = require('./routes/authRoutes')
const bookRoutes = require('./routes/book-routes');
const authorRoutes = require('./routes/author-routes');
const librarianRoutes = require('./routes/librarian-routes');
const studentRoutes = require('./routes/student-routes');
const borrowRoutes = require('./routes/borrowRoutes')
const returnRoutes = require('./routes/returnRoutes')

const app = express();
const PORT = process.env.PORT || 3000;

// connect to database
connectToDB();

// Middleware
app.use(express.json());


// Routes here
app.use('/auth/', authRoutes);
app.use('/api/book', bookRoutes);
app.use('/api/author', authorRoutes);
app.use('/api/librarian', librarianRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/borrow', borrowRoutes);
app.use('/api/return', returnRoutes);



app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`); 
});