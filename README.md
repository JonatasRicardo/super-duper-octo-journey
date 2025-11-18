# super-duper-octo-journey

Code Challenge for Senior Fullstack Frontend Engineer (React + Node.js)
Code Challenge
Overview
You will build a small React application with a backend API using Node.js and Express. The app will display a list of "tasks" fetched from the backend, allow adding new tasks, and mark tasks as completed. You will also write unit and integration tests for both frontend and backend parts.

This challenge assesses your ability to:

Develop React components using hooks and best practices.

Build and support backend endpoints with Node.js/Express.

Write tests using Jest and React Testing Library.

Debug and handle state updates correctly.

Demonstrate clean, maintainable code and clear communication.

Requirements
Backend (Node.js + Express):

Create an Express server with the following endpoints:

GET /tasks - returns a JSON array of tasks.

POST /tasks - accepts a JSON body with { title: string } and adds a new task with completed: false.

PATCH /tasks/:id - toggles the completed status of the task with the given id.

Tasks can be stored in-memory (no database required).

Each task should have an id (unique identifier), title (string), and completed (boolean).

Frontend (React):

Create a React app that:

Fetches and displays the list of tasks from the backend.

Allows adding a new task via an input and button.

Allows toggling the completion status of a task by clicking on it.

Visually distinguish completed tasks (e.g., strikethrough or different style).

Use React Hooks (useState, useEffect) for state and side effects.

Handle loading and error states gracefully.

Testing:

Write unit tests for:

Backend endpoints using Jest (e.g., using supertest).

React components using Jest and React Testing Library.

Tests should cover:

Rendering the task list.

Adding a new task.

Toggling task completion.

Backend API correctness.

Constraints
The entire challenge should be solvable within 30 minutes.

Use only free, publicly available tools and libraries.

No database setup required; in-memory storage is sufficient.

You may use create-react-app or similar for frontend setup.

For backend testing, you can use supertest (free and open source).

External Resources
React

Node.js

Express

Jest

React Testing Library

Supertest (for backend API testing)

Deliverables
Backend code (Express server).

Frontend React components.

Tests for both frontend and backend.

Instructions on how to run the app and tests.

Technologies Relevant to the Challenge
JavaScript (ES6+)

React (with Hooks)

Node.js

Express

Jest

React Testing Library

Supertest (for backend testing)

Optional: CSS for styling completed tasks