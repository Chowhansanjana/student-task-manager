
# Student Task Manager

A simple full-stack web application that helps students manage their daily tasks. Users can add, view, edit, and delete tasks easily.

## Features

- Add new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Store tasks in a MySQL database
- Simple and user-friendly interface

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MySQL

## Project Structure

```text
student-task-manager/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/student-task-manager.git
```

### 2. Open the project folder

```bash
cd student-task-manager
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` folder:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_tasks
```

Replace `your_mysql_password` with your local MySQL password. Never upload your actual `.env` file to GitHub.

### 5. Create the MySQL database

Run these commands in MySQL:

```sql
CREATE DATABASE student_tasks;

USE student_tasks;

CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'Pending'
);
```

### 6. Start the backend server

From the backend folder, run:

```bash
npx nodemon server.js
```

The backend server runs at:

`http://localhost:3000`

### 7. Run the frontend

Open `frontend/index.html` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Add a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Future Improvements

- Add student login and registration
- Add task deadlines
- Add task priority levels
- Improve responsive design


## License

This project is open-source and available under the MIT License.
