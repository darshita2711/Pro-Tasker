# Pro-Tasker – Project Management Application

Pro-Tasker is a full-stack project management application that helps users organize projects and manage tasks in one place.

Users can create an account, log in securely, create and manage projects, organize tasks, and track their progress through a dashboard.

## Live Application

- **Frontend:** [Pro-Tasker Live Demo](https://pro-tasker-oo4j.onrender.com/)
- **Backend API:** [Pro-Tasker Backend](https://pro-tasker-backend-juce.onrender.com/)

## Features

- User registration and login
- Secure password hashing using bcryptjs
- JWT authentication
- Protected application routes
- Create, view, update, and delete projects
- Create, view, update, and delete tasks
- Set task priorities and statuses
- Filter tasks by status and priority
- Dashboard with project and task statistics
- View recent projects and upcoming tasks
- User-specific project and task management

## Technologies Used

### Frontend
- React
- JavaScript
- React Router
- CSS
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

### Deployment
- Render

## Project Structure

```text
capstone-project/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── README.md
├── PROJECT_DOCUMENTATION.md
└── API_DOCUMENTATION.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/darshita2711/Pro-Tasker.git
cd capstone-project
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb