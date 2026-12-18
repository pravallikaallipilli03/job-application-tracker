# Job Application Tracker

A full-stack MERN application that helps freshers keep track of their job applications in one place.

## Problem Statement
Freshers apply to many companies at once, and tracking company, role, dates and progress in notes or spreadsheets quickly becomes messy. This app gives one place to store applications, update their status and see overall progress.

## Features
- Add, view, edit and delete job applications
- Track status: Applied, Online Assessment, Interview, Selected, Rejected
- Change status directly from the application card
- Search by company or job title
- Filter by status
- Dashboard with total and status-wise counts
- Form validation on the frontend and backend
- Loading, empty, success and error states
- Responsive layout

Each application stores: company, job title, description (optional), application date, location, job type, status, posting URL (optional) and notes (optional).

## Technologies Used
- **MongoDB Atlas**: database
- **Express.js** and **Node.js**: REST API
- **React.js** (Vite): frontend
- **Mongoose**: data modelling and validation
- **Axios**: API calls
- **Git and GitHub**: version control

## Architecture
```
React (Vite, port 5173)
   |  Axios HTTP requests (JSON)
   v
Express API (port 5001)
   routes -> controllers -> Mongoose model
   |
   v
MongoDB Atlas (database: job_tracker, collection: jobs)
```

- **Routes** map URLs to controller functions.
- **Controllers** hold the logic for each operation.
- **Model** defines the schema and validation.
- **Error middleware** turns errors (validation, not found, invalid id) into clean JSON responses.

## Project Structure
```
Job_application_tracker/
├── backend/
│   ├── config/db.js
│   ├── controllers/jobController.js
│   ├── middleware/errorMiddleware.js
│   ├── models/Job.js
│   ├── routes/jobRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/jobsApi.js
│   │   ├── components/ (JobForm, JobList, SearchFilter, StatsDashboard)
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
├── screenshots/
└── README.md
```

## Setup and Installation

### Prerequisites
Node.js (LTS), npm, Git, and a free MongoDB Atlas account.

### 1. Clone
```
git clone https://github.com/pravallikaallipilli03/job-application-tracker.git
cd job-application-tracker
```

### 2. MongoDB Atlas
1. Create a free (M0) cluster on MongoDB Atlas.
2. Create a database user with a password (letters and numbers only).
3. Under Network Access, allow your IP address.
4. Copy the connection string for the Node.js driver and add a database name before the `?`, for example `/job_tracker?`.

### 3. Backend
```
cd backend
npm install
cp .env.example .env
```
Edit `.env` and put your connection string in `MONGODB_URI`.

### 4. Frontend
```
cd ../frontend
npm install
```

## Environment Variables
`backend/.env`
Copy `backend/.env.example` to `backend/.env` and replace the placeholders with your own MongoDB Atlas details. Never commit your real `.env` file.
| Variable | Description |
|---|---|
| `PORT` | Backend port (5001) |
| `MONGODB_URI` | MongoDB Atlas connection string |

Optional for the frontend: `VITE_API_URL` (defaults to `http://localhost:5001/api`).

Port 5001 is used because macOS reserves port 5000 for AirPlay.

## Running the Application
Use two terminals.

**Backend**
```
cd backend
npm run dev
```
Expected: `MongoDB connected` and `Server running on port 5001`.

**Frontend**
```
cd frontend
npm run dev
```
Open http://localhost:5173

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/jobs` | List jobs. Optional query: `search`, `status` |
| GET | `/api/jobs/stats` | Total and status-wise counts |
| POST | `/api/jobs` | Create a job application |
| PUT | `/api/jobs/:id` | Update a job application |
| DELETE | `/api/jobs/:id` | Delete a job application |

Errors return JSON: `{ "message": "..." }` with status 400 (validation, invalid id) or 404 (not found).

## Screenshots
| Dashboard | Validation errors |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Validation](screenshots/validation-errors.png) |

| Search and filter | Backend running |
|---|---|
| ![Filter](screenshots/filter-search.png) | ![Backend](screenshots/backend-running.png) |

## Testing Performed
All tests below were run manually.

**Backend API (curl)**
| Test | Result |
|---|---|
| POST valid job | Passed, saved and returned with `_id` |
| GET all jobs | Passed |
| GET stats | Passed, counts correct |
| POST with missing required fields | Passed, 400 with messages |
| PUT status to Interview | Passed, stats updated |
| PUT invalid status | Passed, rejected with error |
| DELETE invalid id | Passed, "Invalid job id" |
| DELETE valid id | Passed |
| DELETE same id again | Passed, "not found" |

**Frontend (browser)**
| Test | Result |
|---|---|
| Add application, success message, dashboard updates | Passed |
| Empty form shows validation errors | Passed |
| Error clears when the field is edited | Passed |
| Edit application | Passed |
| Change status from card | Passed |
| Search by company or title | Passed |
| Filter by status | Passed |
| Delete application | Passed |
| Data persists after restarting both servers | Passed |

## Known Limitations
- No user authentication; all data is shared in one database.
- No pagination; the full list loads at once.
- No automated test suite; testing was manual.
- Future dates are allowed for the application date.
- Delete uses a browser confirm dialog.

## Future Improvements
- User accounts and login
- Pagination and sorting
- Automated tests (Jest, React Testing Library)
- Application reminders and interview dates
- Deployment (Render and Vercel)

## AI Development Experience: Code0
I used the **Code0 (CodeZero AI IDE)** VS Code extension, connected through OpenRouter, as a code-reading and review assistant inside the project. I compared every answer with the real code before relying on it, and some answers had mistakes.

### Task 1: Understanding the backend structure and POST request flow
- **Prompts:** "explain the structure of backend", then a follow-up asking how a POST /api/jobs request flows from the route to the database.
- **How it helped:** It listed the main files and traced route, controller, model and MongoDB with file and line references.
- **What I verified:** I opened the route, controller, model and error middleware files. I found that Code0 first said there was no controllers folder (there is `controllers/jobController.js`), showed a shortened route line (it left out the GET handler), and marked `status` as required when it has a default of "Applied". It also did not mention how validation errors become 400 responses in `errorMiddleware.js`.
- **Outcome:** I could explain the request flow and error handling myself.

### Task 2: Understanding how the frontend fetches and displays jobs
- **Prompt:** "How does the React app fetch and display jobs? Which files are involved?"
- **How it helped:** It mapped `jobsApi.js`, `App.jsx` (state, debounced `loadJobs`), `JobList.jsx` and `SearchFilter.jsx`, and described the data flow.
- **What I verified:** I compared it with `App.jsx` and `jobsApi.js`. The file roles and the 300ms debounce were correct. It wrote `getJobs({ search, statusFilter })`, but the real code sends `status: statusFilter`, because the backend reads a query parameter named `status`.
- **Outcome:** I understood how state changes trigger API calls and re-renders.

### Task 3: Reviewing and improving form validation
- **Prompt:** "Review frontend/src/components/JobForm.jsx for validation bugs or missing cases."
- **How it helped:** It listed five suggestions.
- **What I decided:** I accepted three and tested them in the browser: clear a field's error as soon as the user types, trim text values before submitting, and guard against a missing date when editing. I rejected two: validating `jobType` (the dropdown always has a value) and blocking future dates (a user may log a planned application).
- **Outcome:** Validation behaves better, and the commit is "Improve JobForm validation".

### Other tools
I also used Claude as a step-by-step guide for setup and project structure. I wrote down the results of every test myself.