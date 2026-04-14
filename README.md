# React RBAC Frontend (Production-Ready)

Complete React frontend for Spring Boot RBAC APIs with:

- Basic Authentication login (`username` + `password`)
- Session-based role management using `sessionStorage`
- Route-level protection (`USER` vs `ADMIN`)
- UI-level control (admin controls hidden for non-admin users)
- Loading states, clear error messages, and logout flow

---

## Tech Stack

- React (Create React App)
- Axios
- React Router v6
- Bootstrap + React Bootstrap
- Material UI (`@mui/material`)

---

## Backend APIs Used

- `GET http://localhost:8080/api/user/profile`
- `GET http://localhost:8080/api/admin/dashboard`

---

## Installation Commands (Exact)

### 1) Create React App

```bash
npx create-react-app frontend
cd frontend
```

### 2) Install Required Dependencies

```bash
npm install axios react-router-dom@6 bootstrap react-bootstrap @mui/material @emotion/react @emotion/styled
```

---

## Run the Project (Exact Steps)

1. Start your Spring Boot backend on `http://localhost:8080`.
2. Open terminal in frontend:
   ```bash
   cd frontend
   ```
3. Install packages (if first run):
   ```bash
   npm install
   ```
4. Start frontend:
   ```bash
   npm start
   ```
5. Open in browser:
   - `http://localhost:3000`

---

## RBAC Concept in This Frontend

RBAC is implemented with two roles:

- `USER`
- `ADMIN`

After successful authentication, role is assigned by login rule:

- If username contains `"admin"` (case-insensitive) => `ADMIN`
- Else => `USER`

That role controls:

1. Which dashboard route can be opened
2. Which buttons/controls are visible in UI
3. Which API actions can be triggered from each screen

---

## How Roles Are Stored

On successful login:

- `sessionStorage.setItem("user", username)`
- `sessionStorage.setItem("role", detectedRole)`
- `sessionStorage.setItem("auth", btoa(username + ":" + password))`

Purpose:

- `user`: logged-in identity
- `role`: authorization decisions for UI/routes
- `auth`: Basic Auth token used in `Authorization` header for API calls

On logout:

- `sessionStorage.clear()`
- Redirect to `/`

---

## How UI Is Controlled by Role

Conditional rendering is implemented cleanly via role checks:

- `USER` sees:
  - User dashboard controls (`Get Profile`)
  - No admin action buttons
- `ADMIN` sees:
  - Admin dashboard controls (`Get Admin Data`)
  - User-level controls as well

Navigation bar also adapts by session role:

- Not logged in: only Login
- USER: User dashboard link
- ADMIN: both Admin and User dashboard links

---

## How Protected Routing Works

`ProtectedRoute` is used with React Router v6 to secure routes:

- `/user` allowed only for `role === "USER"`
- `/admin` allowed only for `role === "ADMIN"`

Validation sources:

- `sessionStorage.getItem("user")`
- `sessionStorage.getItem("role")`

Behavior:

- Authorized user => target component rendered
- Unauthorized user =>
  - `/admin`: show `Access Denied`, then redirect to `/`
  - `/user`: direct redirect to `/`

---

## Login Flow

1. User enters `username` and `password`
2. Frontend calls:
   - `GET /api/user/profile` using axios Basic Auth
3. If request succeeds:
   - Save session + role
   - Redirect:
     - `ADMIN` -> `/admin`
     - `USER` -> `/user`
4. If request fails:
   - Show `Invalid login` error
   - Keep user on login page

Loading state is shown during login request.

---

## Dashboard Features

### User Dashboard (`/user`)

- Access: only `USER`
- Buttons:
  - `Get Profile` -> calls `/api/user/profile`
  - `Logout` -> clears session and redirects
- Safety:
  - No admin button rendered for `USER`
  - Handles missing/cleared session with redirect

### Admin Dashboard (`/admin`)

- Access: only `ADMIN`
- If unauthorized:
  - Shows `Access Denied`
  - Redirects to `/`
- Buttons:
  - `Get Admin Data` -> calls `/api/admin/dashboard`
  - `Get Profile` -> calls `/api/user/profile`
  - `Logout` -> clears session and redirects

Both dashboards:

- Show loading spinner during API calls
- Show clear error alerts on request failure
- Render API responses in card view

---

## Edge Cases Handled

- Direct URL access without login
- Manual session clear while app is open
- Non-admin trying to open admin route
- Invalid credentials at login
- API failure after session expiry

---

## Console Logs Included (Important Flows)

The app logs key runtime flows for debugging:

- Login attempt and success/failure
- Role detection result
- Protected route denial and redirects
- API request start/success/failure
- Logout action

---

## Final Project Structure

```text
frontend/
├── src/
│   ├── components/
│   │   ├── Login.js
│   │   ├── UserDashboard.js
│   │   ├── AdminDashboard.js
│   │   └── ProtectedRoute.js
│   ├── App.js
│   └── index.js
└── README.md
```
