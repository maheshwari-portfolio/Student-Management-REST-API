# Student Management REST API

A Student Management REST API built using Node.js, Express.js, and MySQL.

## Features

- Get all students
- Get student by ID
- Add a new student
- Update student details
- Delete a student
- MySQL database integration
- REST API using Express.js

## Technologies Used

- Node.js
- Express.js
- MySQL
- mysql2
- dotenv
- cors

## Installation

1. Clone the repository

```bash
git clone https://github.com/maheshwari-portfolio/Student-Management-REST-API.git
```

2. Go to the project folder

```bash
cd Student-Management-REST-API
```

3. Install dependencies

```bash
npm install
```

4. Configure the MySQL database and `.env` file.

5. Start the server

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get student by ID |
| POST | /api/students | Add a student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Database

Database Name: `student_management`

Table Name: `students`

## Author

Monisha

B.Tech Information Technology