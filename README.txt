User Directory - TCS Assignment

Overview
--------
This is a small full-stack User Directory application built as part of a TCS Senior .NET Developer assignment.

The application demonstrates:
- ASP.NET Core 8 Web API
- SQLite database with Entity Framework Core
- React (Vite) frontend
- Client-side and server-side validation
- Simple but clean UI
- Clean architecture using Repository + Unit of Work + Service layer
- Basic JWT login flow and protected routes (bonus)

--------------------------------------------------------------------------------
1. Architecture
--------------------------------------------------------------------------------

Backend (ASP.NET Core Web API)
------------------------------
- Technology: .NET 8, ASP.NET Core Web API, Entity Framework Core, SQLite
- Project folder: backend/

Main components:
- Models/User.cs
  - User entity with validation attributes
  - Fields: Id, Name, Age, City, State, Pincode
  - Validation:
    - Name: required, 2–100 characters
    - Age: 0–120
    - City: required
    - State: required
    - Pincode: required, 4–10 characters

- Data/AppDbContext.cs
  - EF Core DbContext
  - DbSet<User> Users
  - Configured to use SQLite

- Infrastructure/GenericRepository
  - IGenericRepository<T> / GenericRepository<T>
  - Provides GetAllAsync, GetByIdAsync, AddAsync, Delete

- Infrastructure/UnitOfWork
  - IUnitOfWork / UnitOfWork
  - CommitAsync() wraps SaveChangesAsync()

- ServiceLayer/UserService
  - IUserService / UserService
  - Business logic for users:
    - GetAllUsersAsync
    - GetUserByIdAsync
    - AddUserAsync
    - UpdateUserAsync
    - DeleteUserAsync

- Controllers/UsersController
  - Route: /api/users
  - Endpoints:
    - GET /api/users          -> list all users
    - GET /api/users/{id}     -> get user by id (404 if not found)
    - POST /api/users         -> create user (validates input, returns 201 Created)
    - PUT /api/users/{id}     -> update user (404 if not found)
    - DELETE /api/users/{id}  -> delete user (404 if not found)

- Controllers/AuthController (bonus)
  - Route: /api/auth/login
  - Simple demo login:
    - Username: admin
    - Password: password123
  - Returns a JWT token used by the frontend.

- Database
  - SQLite database configured via EF Core.
  - Database file is created automatically on first run using Database.EnsureCreated().
  - Connection string is stored in appsettings.json.

- Swagger / OpenAPI
  - Swagger UI enabled in Development environment.
  - Allows testing all endpoints directly from the browser.

Frontend (React + Vite)
-----------------------
- Technology: React, Vite, React Router, Axios, React Toastify
- Project folder: frontend/

Main components:
- src/config.js
  - Contains API_BASE_URL pointing to the backend (e.g., https://localhost:7151).

- src/api.js
  - Axios apiClient with baseURL = API_BASE_URL.
  - setAuthToken(token) helper:
    - Saves token to localStorage.
    - Sets/clears Authorization: Bearer <token> header on apiClient.

- src/components/Navbar.jsx
  - Top navigation bar.
  - Shows:
    - "List" link (always)
    - "Add" + "Logout" when authenticated
    - "Login" when not authenticated

- src/layout/MainLayout.jsx
  - Wraps Navbar and renders page content.

- src/routes/AppRoutes.jsx
  - Configures React Router routes:
    - "/"      -> redirects to "/list"
    - "/list"  -> ListUsers page
    - "/add"   -> AddUser page (protected by PrivateRoute)
    - "/login" -> Login page

- src/routes/PrivateRoute.jsx
  - Checks for authToken in localStorage.
  - If token exists -> renders children.
  - If no token -> redirects to /login.
  - Used to protect the Add page.

- src/pages/ListUsers.jsx
  - Fetches users from GET /api/users on mount.
  - Shows:
    - Loading spinner while fetching
    - Error message on failure
    - "No users found." when list is empty
    - Table with columns: Name, Age, City, State, Pincode

- src/pages/AddUser.jsx
  - Form fields:
    - Name, Age, City, State, Pincode
  - Client-side validation:
    - Same rules as backend (Name length, Age range, etc.)
  - Shows inline validation messages under each field.
  - On valid submit:
    - Calls POST /api/users using apiClient (with Bearer token if logged in)
    - Shows success toast
    - Redirects back to /list

- src/pages/Login.jsx
  - Simple login form (username/password).
  - Calls POST /api/auth/login.
  - On success:
    - Reads token from response
    - Calls setAuthToken(token)
    - Redirects to /list
    - Shows success toast

- src/index.css
  - Styling for header, table, forms, buttons, loading spinner, and page container.
  - Simple but clean/light dashboard style.

--------------------------------------------------------------------------------
2. How to Run the Project
--------------------------------------------------------------------------------

Prerequisites
-------------
- .NET SDK 8 or later
- Node.js (LTS version recommended)
- npm or yarn

Backend
-------
1. Open a terminal in the backend folder:
   cd backend

2. Restore and run:
   dotnet restore
   dotnet run

3. The API will start on a URL similar to:
   https://localhost:7151

4. Open Swagger UI in a browser:
   https://localhost:7151/swagger

Frontend
--------
1. Open a terminal in the frontend folder:
   cd frontend

2. Install dependencies:
   npm install

3. Start the development server:
   npm run dev

4. The frontend usually runs at:
   http://localhost:5173

5. Make sure API_BASE_URL in src/config.js matches the backend URL from dotnet run.

--------------------------------------------------------------------------------
3. Validation Rules
--------------------------------------------------------------------------------

Both frontend and backend enforce the same rules:

- Name:
  - Required
  - Minimum length: 2 characters
  - Maximum length: 100 characters

- Age:
  - Required
  - Integer
  - Range: 0 to 120

- City:
  - Required

- State:
  - Required

- Pincode:
  - Required
  - Minimum length: 4 characters
  - Maximum length: 10 characters

--------------------------------------------------------------------------------
4. Authentication (Bonus)
--------------------------------------------------------------------------------

- A simple JWT-based login flow is implemented as a bonus feature.
- Endpoint: POST /api/auth/login
- Demo credentials:
  - Username: admin
  - Password: password123
- On successful login, the API returns a JWT token.
- The frontend:
  - Stores the token in localStorage
  - Sets it on the Axios instance as Authorization: Bearer <token>
  - Protects the Add page using a PrivateRoute component
  - Shows Login / Logout options in the Navbar based on authentication state

Due to time and focus on core requirements, the authentication is intentionally kept minimal and is meant to demonstrate the understanding of JWT rather than full production security.

--------------------------------------------------------------------------------
5. AI / Tools Used
--------------------------------------------------------------------------------

I used AI assistance (ChatGPT) during development for:
- Generating some boilerplate React components and CSS
- Helping with JWT configuration and troubleshooting
- Reviewing the architecture against the assignment requirements

All integration logic, wiring, and testing of the full stack (React + API + SQLite) were done by me.

--------------------------------------------------------------------------------
6. How to Use
--------------------------------------------------------------------------------

1. Start the backend and frontend as described above.
2. Open the React app in the browser.
3. Navigate to "Login" and login using:
   - admin / password123
4. Go to "Add" to create a new user (form with validation).
5. After saving, you are redirected to "List" and the new user appears in the table.
6. Try invalid inputs to see client-side validation in action.
7. You can also test the API directly using Swagger.

End of README.
