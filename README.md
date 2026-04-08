# tsa-lib-management
TS Academy Library Management Assignment

TS Academy Assignment on School Library Management  API

Tech Stack:
- Node.js
- Express.js
- MongoDB (with Mongoose)

Aim: This assignment is focused on building a RESTful API that manages authors, books, students, library attendants, borrow and return book. It also ensures that permissions for some roles are granted to some persons (student, library attendant) like adding a new book, updating book, deleting book, borrowing book, etc using MVC (Model-View-Controller) pattern.

Steps in building the project:

- I created a new NodeJS project and installed the necessary dependencies/packages

- I created various models like bookSchema, userSchema, userInfo Schema (to register and to login)

- I built some controllers to manage books, users, authentications.

- I created routes and linked each controller to the proper routes for functionality

-   To ensure books are added, updated, deleted, borrowed, and returned based on role, I added JWT Authentication as a layer of security.

- For the safety of users password during registration, I utilized bcrypt for hashing of password. With this, users are assured that their data are private.

- Also, I made use of MongoDB to store users data to ensure that each name and email is unique to a particular user.

- For API documentation, I made use of Postman to run all the endpoints and to generate a token for login.
