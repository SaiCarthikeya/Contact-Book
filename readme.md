# Contact Book - Full Stack Application

A simple and responsive web application for managing contacts. Built with a React frontend and a Node.js/Express backend, this app allows users to add, view, and delete contacts stored in a MongoDB database.

-----

## Setup and Installation

Follow these steps to get the project running on your local machine.

### Prerequisites

  - Node.js (v18+ recommended)
  - npm or yarn
  - A MongoDB database (local or a free cloud instance from MongoDB Atlas)

-----

### 1\. Backend Setup

First, set up and run the backend server.

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Create a .env file in the /backend directory and add your variables
# You can copy the example below
```

Create a file named `.env` in the `/backend` folder and add the following, replacing the placeholder with your MongoDB connection string:

```
MONGO_URI=your_mongodb_connection_string_here
PORT=5000
```

```bash
# Start the backend server
npm run dev
```

The backend server should now be running on `http://localhost:5000`.

-----

### 2\. Frontend Setup

In a **new terminal window**, set up and run the React frontend.

```bash
# Navigate to the frontend directory from the project root
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm run dev
```

The frontend application should now be running, and your browser will open to a URL like `http://localhost:5173`. The app will connect to the backend server automatically.