# TaskFlow Lite

A simple and elegant task management web application built with Next.js and React.

## Features

- ✅ **Full CRUD Operations** - Create, read, update, and delete tasks
- 🔍 **Smart Filtering** - Filter tasks by status (All, To Do, In Progress, Done)
- 📊 **Automatic Sorting** - Tasks sorted by creation date (newest first)
- 🎨 **Modern UI** - Clean, responsive design with Tailwind CSS
- ✔️ **Form Validation** - Client-side validation with helpful error messages
- 🔔 **Confirmation Dialogs** - Safe deletion with confirmation modals
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Loading States** - Visual feedback during API operations
- 🛡️ **Error Handling** - Graceful error handling with user-friendly messages

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **UI Library:** React 18
- **Styling:** Tailwind CSS
- **Data Storage:** JSON file-based persistence
- **API:** Next.js API Routes

## Project Structure

```
tesla/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── tasks/
│   │   │       ├── route.js          # GET, POST /api/tasks
│   │   │       └── [id]/
│   │   │           └── route.js      # PUT, DELETE /api/tasks/:id
│   │   ├── tasks/
│   │   │   ├── new/
│   │   │   │   └── page.js           # Create task page
│   │   │   └── [id]/
│   │   │       └── edit/
│   │   │           └── page.js       # Edit task page
│   │   ├── layout.js                 # Root layout
│   │   ├── page.js                   # Home/Task list page
│   │   ├── not-found.js              # 404 page
│   │   └── globals.css               # Global styles
│   ├── components/
│   │   ├── TaskCard.js               # Individual task display
│   │   ├── TaskForm.js               # Reusable form component
│   │   ├── StatusFilter.js           # Filter buttons
│   │   └── DeleteConfirmModal.js     # Delete confirmation modal
│   └── lib/
│       └── taskStorage.js            # Data persistence layer
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone or download the repository**

2. **Install dependencies**

```bash
npm install
```

3. **Run the development server**

```bash
npm run dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

The application will create a `tasks.json` file automatically in the root directory to store your tasks.

## Available Scripts

- `npm run dev` - Start development server on http://localhost:3000
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint to check code quality

## Usage

### Creating a Task

1. Click the "**+ New Task**" button on the home page
2. Fill in the required **Title** field
3. Optionally add a **Description**
4. Select a **Status** (To Do, In Progress, or Done)
5. Click "**Create Task**"

### Viewing Tasks

- All tasks are displayed on the home page
- Tasks are automatically sorted by creation date (newest first)
- Each task shows its title, description, status, and creation date

### Filtering Tasks

Use the filter buttons at the top of the task list:

- **All** - Show all tasks
- **To Do** - Show only tasks with "To Do" status
- **In Progress** - Show only tasks with "In Progress" status
- **Done** - Show only completed tasks

### Editing a Task

1. Click the "**Edit**" button on any task card
2. Modify the task details
3. Click "**Update Task**"

### Deleting a Task

1. Click the "**Delete**" button on any task card
2. Confirm the deletion in the modal dialog
3. The task will be permanently removed

## API Endpoints

### GET /api/tasks

Fetch all tasks

**Response:** `200 OK`

```json
[
  {
    "id": "1703001234567",
    "title": "Sample Task",
    "description": "Task description",
    "status": "todo",
    "createdAt": "2024-12-24T10:00:00.000Z"
  }
]
```

### POST /api/tasks

Create a new task

**Request Body:**

```json
{
  "title": "New Task",
  "description": "Optional description",
  "status": "todo"
}
```

**Response:** `201 Created`

### PUT /api/tasks/:id

Update an existing task

**Request Body:**

```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "in-progress"
}
```

**Response:** `200 OK`

### DELETE /api/tasks/:id

Delete a task

**Response:** `200 OK`

## Data Storage

Tasks are stored in a `tasks.json` file in the project root directory. The file is automatically created on first run. Each task has the following structure:

```json
{
  "id": "unique-timestamp",
  "title": "string (required)",
  "description": "string (optional)",
  "status": "todo | in-progress | done",
  "createdAt": "ISO 8601 date string"
}
```

## Error Handling

The application includes comprehensive error handling:

- **Form Validation:** Title is required when creating/editing tasks
- **API Errors:** User-friendly error messages for failed API calls
- **404 Pages:** Custom not-found page for invalid routes
- **Loading States:** Visual feedback during data fetching
- **Network Errors:** Retry functionality for failed requests

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- Built using Next.js App Router (recommended for new projects)
- Uses React Server Components where appropriate
- Client components marked with 'use client' directive
- File-based routing following Next.js conventions
- No external database required - uses JSON file storage

## Future Enhancements (Out of Scope)

The following features were intentionally excluded per project requirements:

- User authentication
- Real-time updates
- Third-party integrations
- Advanced state management (Redux)

## License

This project is provided as-is for evaluation purposes.

## Support

For questions or issues, please refer to the project documentation or contact the development team.

---

**Built with ❤️ using Next.js and React**
