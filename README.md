# Task Management

A simple task management API built with Node.js, Express, and MongoDB.

## Features

- Create, read, update, and delete tasks
- Track task status (pending, in-progress, completed)
- Store task descriptions and completion dates
- RESTful API endpoints

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm

## Installation

1. Clone or download the project to your local machine.

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the project root with the following:
```
MONGO_URI=mongodb://localhost:27017/taskdb
PORT=8000
```

Replace `MONGO_URI` with your MongoDB connection string if using MongoDB Atlas or a different server.

## Running the Server

Start the server with:
```bash
node server.js
```

You should see:
```
mongodb connected
server running on port 8000
```

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/:id` - Get a specific task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Project Structure

```
task management/
├── config/
│   └── db.js           # Database connection
├── models/
│   └── taskModel.js    # Task schema
├── routes/
│   └── taskRoutes.js   # API routes
├── app.js              # Express app setup
├── server.js           # Server entry point
├── .env                # Environment variables
├── package.json        # Dependencies
└── README.md           # This file
```

## Technologies Used

- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **dotenv** - Environment variables

## License

MIT