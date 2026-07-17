# Project Bunter-buddy.AI

A full-stack AI chat application built with Node.js, Express, MongoDB, React, and Vite. The backend stores chat threads and forwards user messages to the Groq-compatible AI endpoint, while the frontend provides a responsive chat UI.

## Overview

This repository contains two main parts:
- `Backend/` — Express API server with MongoDB persistence
- `Frontend/` — React + Vite UI for chat interaction

The app supports:
- Creating and managing chat threads
- Saving conversations in MongoDB
- Sending user messages to an AI model
- Returning AI-generated responses
- Fetching and deleting chat history

## Features

- Express REST API
- MongoDB persistence with Mongoose
- Chat thread management
- AI response generation via Groq API / OpenAI-compatible endpoint
- Frontend built with React and Vite
- CORS support for browser integration

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS
- UUID (unique identifier generation)
- React
- Vite
- React Spinners (loading indicators)
- Groq API / OpenAI-compatible endpoint

## Project Structure

```bash
PROJECT-CHATGPT/
├── Backend/
│   ├── models/
│   │   └── Thread.js
│   ├── routes/
│   │   └── chat.js
│   ├── utils/
│   │   └── openai.js
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Chat.jsx
│   │   ├── ChatWindow.jsx
│   │   ├── Sidebar.jsx
│   │   ├── MyContext.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── README.md
└── readme.md
```

## Prerequisites

Make sure you have the following installed:
- Node.js (v18 or higher recommended)
- MongoDB running locally or a cloud MongoDB URI
- A Groq API key

## Backend Setup

1. Open the Backend folder:
   ```bash
   cd PROJECT-CHATGPT/Backend
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```
   This will install: Express, MongoDB Mongoose, CORS, dotenv, UUID, and more.

3. Create a `.env` file in the `Backend` folder with:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   GROQ_API_KEY=your_groq_api_key
   ```

## Frontend Setup

1. Open the Frontend folder:
   ```bash
   cd PROJECT-CHATGPT/Frontend
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```
   This will install: React, Vite, React Spinners (for loading states), UUID (for unique identifiers), and more.

## Running the App

### Start the Backend

From `Backend/`:

```bash
node server.js
```

Or with nodemon:

```bash
npx nodemon server.js
```

The backend runs on:

```bash
http://localhost:8000
```

### Start the Frontend

From `Frontend/`:

```bash
npm run dev
```

The frontend runs on Vite's default dev server, usually:

```bash
http://localhost:5173
```

## API Endpoints

### Test Database Connection
- POST `/api/test`

### Get All Threads
- GET `/api/thread`

### Get Messages for a Specific Thread
- GET `/api/thread/:threadId`

### Delete a Thread
- DELETE `/api/thread/:threadId`

### Send a Message to the AI
- POST `/api/chat`

Example request body:

```json
{
  "threadId": "thread-1",
  "message": "Hello, how are you?"
}
```

## Usage

1. Start the backend server.
2. Start the frontend dev server.
3. Open the frontend in your browser.
4. Send messages through the chat UI.
5. Conversations are stored in MongoDB and AI responses are returned from the configured Groq model.


"# PROJECT-BUNTER-BUDDY-AI" 
