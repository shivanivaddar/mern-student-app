# MERN Stack Student Management App

A hands-on full-stack web application built during a 2-day MERN (MongoDB, Express.js, React, Node.js) workshop.

## Features

- **Add Student**: Create new student records with roll number, name, branch, email, phone, and semester
- **Edit Student**: Update existing student information
- **Delete Student**: Remove student records from the database
- **View All Students**: Display a table with all registered students
- **Responsive UI**: Mobile-friendly design with adaptive container widths on different screen sizes

## Tech Stack

### Frontend
- **React** - UI library
- **Axios** - HTTP client for API communication
- **CSS** - Custom styling with responsive media queries

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database

## Project Structure

```
student-app/
├── backend/
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── student.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── StudentForm.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── README.md
└── .gitignore
```

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB running locally or MongoDB Atlas connection string

### Backend Setup
```bash
cd backend
npm install
node server.js
```
The backend runs on `http://localhost:5000`

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
The frontend runs on `http://localhost:3000` (or next available port)

## API Endpoints

- `GET /students` - Fetch all students
- `POST /students` - Create a new student
- `PUT /students/:id` - Update a student
- `DELETE /students/:id` - Delete a student

## Usage

1. Start the backend server
2. Start the frontend development server
3. Open http://localhost:3000 in your browser
4. Use the form to add, edit, or delete students
5. View all students in the table below the form

## Workshop Notes

This project was completed as part of a hands-on 2-day MERN stack development workshop, covering:
- Building RESTful APIs with Express.js
- CRUD operations with MongoDB
- React component lifecycle and state management
- Frontend-backend integration
- Responsive UI design

## Author

Built during MERN Workshop - 2 Days Hands-on Experience

## License

MIT
