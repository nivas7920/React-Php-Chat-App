
# Chat Application

A real-time chat application built with PHP backend and React frontend.

## Features

- User registration and authentication
- Real-time messaging between users
- User list display
- Responsive UI

## Tech Stack

### Backend
- PHP
- MySQL

### Frontend
- React.js 
- CSS for styling

## Installation

### Database Setup

1. Create a MySQL database named `chat-application`
2. Run the schema file to create tables:
   ```sql
   mysql -u root -p Chat-Application < database/schema.sql
   ```

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
   2. Ensure your web server (e.g., Apache) is configured to serve the backend directory.


### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will run on `http://localhost:3000` and connect to the backend at `http://localhost/chat-application/backend`.

## Usage

1. Register a new account or login with existing credentials.
2. Select a user from the users list to start chatting.
3. Send and receive messages in real-time.


