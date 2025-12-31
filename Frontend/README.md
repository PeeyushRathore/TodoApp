# Todo App Frontend

A full-featured Todo application with authentication built with React (Vite) and Material UI.

## Features

- ✅ User Authentication (Signup/Login)
- ✅ JWT Token Storage (localStorage)
- ✅ Protected Routes
- ✅ Todo CRUD Operations
- ✅ Pagination
- ✅ Search/Filter
- ✅ Mark All Completed
- ✅ Dark Mode Toggle
- ✅ Role-based Access (Admin/User)
- ✅ Loading States & Error Handling

## Tech Stack

- **React 18** - UI Library
- **Vite** - Build Tool
- **React Router DOM** - Routing
- **Material UI** - UI Components
- **Axios** - HTTP Client

## Project Structure

```
src/
├── pages/
│   ├── Login.jsx          # Login page
│   ├── Signup.jsx         # Signup page
│   ├── Dashboard.jsx      # Main dashboard with todo list
│   ├── AddTodo.jsx        # Add new todo page
│   └── EditTodo.jsx       # Edit existing todo page
├── components/
│   ├── TodoItem.jsx       # Individual todo item component
│   └── ProtectedRoute.jsx # Route protection component
├── context/
│   └── AuthContext.jsx    # Authentication context
├── utils/
│   └── api.js             # API configuration
├── App.jsx                # Main app component
└── main.jsx               # Entry point
```

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Backend API Requirements

The frontend expects a backend API running on `https://todo-app-backend-5a2r.vercel.app` with the following endpoints:

### Authentication
- `POST /api/auth/signup` - User registration
  - Body: `{ name, email, password }`
  - Returns: `{ token, user }`

- `POST /api/auth/login` - User login
  - Body: `{ email, password }`
  - Returns: `{ token, user }`

- `GET /api/auth/me` - Get current user
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ user }`

### Todos
- `GET /api/todos` - Get todos (with pagination & search)
  - Query params: `page`, `limit`, `search`
  - Returns: `{ todos, totalPages }`

- `POST /api/todos` - Create todo
  - Body: `{ title, description }`
  - Returns: `{ todo }`

- `GET /api/todos/:id` - Get single todo
  - Returns: `{ todo }`

- `PATCH /api/todos/:id` - Update todo
  - Body: `{ title?, description?, completed? }`
  - Returns: `{ todo }`

- `DELETE /api/todos/:id` - Delete todo
  - Returns: `{ message }`

- `PATCH /api/todos/mark-all-completed` - Mark all todos as completed
  - Returns: `{ message }`

## Environment Setup

The app uses a proxy configuration in `vite.config.js` to forward `/api` requests to `https://todo-app-backend-5a2r.vercel.app`. For production, the backend URL is configured via the `VITE_API_URL` environment variable in the `.env` file.

## Features Explained

### Authentication
- JWT tokens are stored in `localStorage`
- Protected routes automatically redirect to login if no token is present
- Token is automatically included in API requests

### Pagination
- Todos are paginated with 5 items per page
- Page navigation is handled automatically

### Search/Filter
- Real-time search through todo titles and descriptions
- Search resets pagination to page 1

### Dark Mode
- Toggle between light and dark themes
- Preference is saved in localStorage

### Role-based Access
- User roles (admin/user) are displayed in the dashboard
- Backend should handle role-based permissions

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

