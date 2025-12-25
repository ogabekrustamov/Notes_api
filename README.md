# Notes API

A simple REST API for managing notes.

## About This Project

I built this API to demonstrate my understanding of backend development using Node.js, Express, and TypeScript. The API allows users to create, read, update, and delete notes through standard HTTP requests.

The project stores data in memory (no database required), which means notes will reset when the server restarts. This was intentional as per the project requirements.

## What I Used

- **Node.js** - JavaScript runtime for running the server
- **Express** - Web framework for handling HTTP requests
- **TypeScript** - Adds type safety to JavaScript

## Features

**Core Features:**
- Create new notes
- View all notes or a single note
- Update existing notes
- Delete notes
- Input validation with clear error messages
- Proper HTTP status codes (200, 201, 400, 404, 500)

**Bonus Features:**
- Pagination (navigate through notes page by page)
- Search notes by keyword
- Centralized error handling

**Extra:**
- Frontend interface for easy interaction


## Request Lifecycle

1. CLIENT REQUEST
   POST http://localhost:3000/notes
   Body: { "title": "Meeting", "content": "Notes here" }

2. INDEX.TS (Entry Point)
   express.json() parses the JSON body
   app.use('/notes', noteRoutes) matches the URL

3. ROUTES (noteRoutes.ts)
   router.post('/', createNote) matches POST method
   Calls createNote function

4. CONTROLLER (noteController.ts)
   Extract title and content from req.body
   Validate: Are fields present? Are they strings?
   Create note object with auto-generated ID
   Push to notes array (in-memory storage)

5. RESPONSE
   Status: 201 Created
   Body: { success: true, data: newNote }

6. ERROR PATH (if something fails)
   Validation fails → 400 Bad Request
   Note not found → 404 Not Found
   Unexpected error → globalErrorHandler → 500



## Getting Started

### Prerequisites

Make sure you have Node.js installed on your computer. You can check by running:
```bash
node --version
```

If you don't have it, download it from [nodejs.org](https://nodejs.org).

### Installation

1. Clone this repository:
```bash
git clone https://github.com/your-username/notes-api.git
```

2. Go into the project folder:
```bash
cd notes-api
```

3. Install the required packages:
```bash
npm install
```

4. Start the server:
```bash
npm run dev
```

You should see:
```
Server is running on http://localhost:3000
```

5. Open your browser and go to `http://localhost:3000` to see the frontend, or use Postman to test the API directly.

## API Endpoints

Here are all the available endpoints:

| Action | Method | URL | Description |
|--------|--------|-----|-------------|
| Get all notes | GET | /notes | Returns all notes (with pagination) |
| Get one note | GET | /notes/:id | Returns a specific note |
| Create note | POST | /notes | Creates a new note |
| Update note | PUT | /notes/:id | Updates an existing note |
| Delete note | DELETE | /notes/:id | Deletes a note |

## How to Use the API

### Creating a Note

Send a POST request to `/notes` with JSON body:
```json
{
  "title": "My First Note",
  "content": "This is what I want to remember"
}
```

You'll get back:
```json
{
  "success": true,
  "message": "Note created successfully.",
  "data": {
    "id": 1,
    "title": "My First Note",
    "content": "This is what I want to remember",
    "createdAt": "2024-12-19T10:30:00.000Z",
    "updatedAt": "2024-12-19T10:30:00.000Z"
  }
}
```

### Getting All Notes

Send a GET request to `/notes`.

You can also add query parameters:
```
/notes?page=1&limit=5      → Get 5 notes from page 1
/notes?search=shopping     → Find notes containing "shopping"
/notes?search=work&page=2  → Search and paginate together
```

### Getting a Single Note

Send a GET request to `/notes/1` (replace 1 with the note ID).

### Updating a Note

Send a PUT request to `/notes/1` with the fields you want to change:
```json
{
  "title": "Updated Title"
}
```

You can update just the title, just the content, or both.

### Deleting a Note

Send a DELETE request to `/notes/1`.

## Error Handling

The API returns clear error messages when something goes wrong:

**Missing required fields (400 Bad Request):**
```json
{
  "success": false,
  "error": "Title and content are required."
}
```

**Note not found (404 Not Found):**
```json
{
  "success": false,
  "error": "Note with ID 99 not found."
}
```

**Invalid ID format (400 Bad Request):**
```json
{
  "success": false,
  "error": "Invalid ID format. ID must be a number."
}
```

**Server error (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "Internal server error. Something went wrong."
}
```

## Project Structure
```
notes-api/
├── public/                 # Frontend files
│   ├── index.html          # Main HTML page
│   ├── styles.css          # Styling
│   └── app.js              # Frontend JavaScript
├── src/                    # Backend TypeScript code
│   ├── controllers/        # Business logic
│   │   └── noteController.ts
│   ├── middleware/         # Error handling
│   │   └── errorHandler.ts
│   ├── routes/             # API endpoints
│   │   └── noteRoutes.ts
│   ├── types/              # TypeScript interfaces
│   │   └── note.ts
│   └── index.ts            # Entry point
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## Available Scripts

 Command           What it does 

| `npm run dev` | Starts the server in development mode (auto-restarts on changes) |
| `npm run build` | Compiles TypeScript to JavaScript |
| `npm start` | Runs the compiled JavaScript (for production) |

## Testing with Postman

1. Download Postman from [postman.com](https://www.postman.com/downloads/)
2. Create a new request
3. Set the method (GET, POST, PUT, DELETE)
4. Enter the URL (e.g., `http://localhost:3000/notes`)
5. For POST and PUT, go to Body → raw → JSON and enter your data
6. Click Send

## Things I Learned

Building this project helped me understand:

- How REST APIs work and why conventions matter
- The importance of proper error handling and status codes
- How TypeScript catches bugs before they happen
- Organizing code with separation of concerns
- How frontend and backend communicate through HTTP

## What Could Be Added

If I had more time, I might add:

- A real database (PostgreSQL or MongoDB)
- User authentication
- Note categories or tags
- File attachments
- Unit tests

## Author

**Ogabek Rustamov**

Computer and Information Engineering Student at INHA University in Tashkent
