# Food Discovery & Delivery App

A full-stack food discovery and ordering application built with React, Express, MongoDB, and Cloudinary. Users browse food videos, interact with dishes, manage addresses, and place orders. Food partners manage their dishes and profiles.

## Technology

| Area | Technology |
|---|---|
| Frontend | React 19, Vite, React Router 7, Tailwind CSS |
| Backend | Node.js, Express 5, Mongoose 9 |
| Database | MongoDB |
| Media | Cloudinary |
| Authentication | JWT, HTTP-only cookies, bearer tokens |
| Deployment | Docker Compose, nginx, Vercel configuration |

## Repository Structure

```text
food/
├── backend/
│   ├── api/index.js                  # Vercel serverless entry
│   ├── src/
│   │   ├── app.js                    # Express middleware and route mounting
│   │   ├── controller/
│   │   │   ├── auth.controller.js
│   │   │   ├── admin.controller.js
│   │   │   ├── food.controller.js
│   │   │   ├── foodpartner.controller.js
│   │   │   ├── interaction.controller.js
│   │   │   ├── order.controller.js
│   │   │   └── user.controller.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── admin.routes.js
│   │   │   ├── food.routes.js        # Aggregates food domain routes
│   │   │   ├── food-item.routes.js
│   │   │   ├── interaction.routes.js
│   │   │   ├── order.routes.js
│   │   │   ├── user.routes.js
│   │   │   └── food-parter.routes.js
│   │   ├── middleware/auth.middleware.js
│   │   ├── models/
│   │   ├── services/
│   │   └── db/db.js
│   ├── server.js                     # Local server entry
│   ├── seedAdmin.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── routers/
│   │   │   ├── AppRouter.jsx         # Route aggregator
│   │   │   ├── adminRoutes.jsx
│   │   │   ├── authRoutes.jsx
│   │   │   ├── appRoutes.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   ├── components/
│   │   ├── adminpanels/
│   │   ├── context/
│   │   ├── create-food/
│   │   ├── bottombtn/
│   │   └── skeleton/
│   └── package.json
├── docker-compose.yml
├── nginx.conf
└── README.md
```

## Backend Separation

The backend uses a route aggregator plus domain-specific route modules:

- `food-item.routes.js`: create, read, search, update, and delete food items
- `interaction.routes.js`: likes, saves, comments, and saved items
- `order.routes.js`: orders, discounts, and cancellations
- `user.routes.js`: profile, addresses, and profile-picture upload
- `food.routes.js`: mounts all food-domain route modules and the authenticated partner profile route

Controllers follow the same domain split:

- `food.controller.js`: food-item operations
- `interaction.controller.js`: social interactions
- `order.controller.js`: order operations
- `user.controller.js`: user profile operations
- `foodpartner.controller.js`: public and authenticated partner profiles

## Frontend Separation

Frontend routes are split by domain:

- `adminRoutes.jsx`: admin login and protected admin pages
- `authRoutes.jsx`: user and partner login, registration, and password-reset pages
- `appRoutes.jsx`: feed, profiles, ordering, search, policy, and fallback pages
- `ProtectedRoute.jsx`: verifies the JWT against a backend session endpoint before mounting protected pages
- `AppRouter.jsx`: combines all route groups with `useRoutes`

The frontend guard is a UX/security convenience. Every protected API endpoint also enforces authentication and role checks in backend middleware.

## Route Protection

`ProtectedRoute` supports three roles:

| Role | Session endpoint | Login redirect |
|---|---|---|
| User | `GET /api/auth/user/session` | `/user/login` |
| Food partner | `GET /api/auth/food-partner/session` | `/partner/login` |
| Admin | `GET /api/auth/admin/session` | `/admin/login` |

The guard sends the token stored in `localStorage` as a bearer token. The backend verifies the token and loads the corresponding database record. Admin UI access no longer relies on a client-controlled `localStorage` role value.

## API Routes

### Authentication

```text
POST /api/auth/user/register
POST /api/auth/user/login
POST /api/auth/user/logout
POST /api/auth/user/forgot-password
POST /api/auth/user/reset-password/:token
GET  /api/auth/user/session

POST /api/auth/food-partner/register
POST /api/auth/food-partner/login
POST /api/auth/food-partner/logout
POST /api/auth/food-partner/forgot-password
POST /api/auth/food-partner/reset-password/:token
GET  /api/auth/food-partner/session

GET  /api/auth/admin/session
```

### Food and Interactions

```text
POST   /api/food
POST   /api/food/create-food
GET    /api/food
GET    /api/food/search?q=query
PUT    /api/food/:id
DELETE /api/food/:id

POST /api/food/like
POST /api/food/save
POST /api/food/comment
GET  /api/food/comments/:foodId
GET  /api/food/saved
```

### Orders and User Data

```text
POST /api/food/order
GET  /api/food/order-list
POST /api/food/discount
POST /api/food/order-cancel

GET    /api/food/user/profile
POST   /api/food/user/address
DELETE /api/food/user/address/:addressId
PATCH  /api/food/user/address/:addressId/default
POST   /api/food/user/profile-pic
```

### Partner and Admin

```text
GET /api/food/profile
GET /api/foodpartner/:id

POST   /api/admin/login
GET    /api/admin/users
GET    /api/admin/allfoodpartners
GET    /api/admin/allorders
GET    /api/admin/allvideocomments
DELETE /api/admin/deletevideocomment/:id
```

## Local Setup

### Requirements

- Node.js 18 or newer
- MongoDB URI
- Cloudinary account
- Optional email account for the email service

### Backend

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food
JWT_SECRET=replace-with-a-long-random-secret
FRONTEND_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

Admin_Email=
Admin_Password=

EMAIL_USER=
CLIENT_ID=
CLIENT_SECRET=
REFRESH_TOKEN=
```

Install and run:

```bash
cd backend
npm install
npm run dev
```

The backend runs at `http://localhost:5000`.

### Frontend

Create `frontend/.env`:

```env
VITE_BASE_URL=http://localhost:5000
```

Install and run:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server runs at `http://localhost:5173`.

## Scripts

### Backend

```bash
npm run dev      # Nodemon development server
npm start        # Node server
```

### Frontend

```bash
npm run dev      # Vite development server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # ESLint
```

## Docker

The root Compose file builds the frontend and backend and starts nginx on port 80:

```bash
docker compose up --build
```

Services:

- Frontend: container port 80, published to host port 3000
- Backend: container port 5000, published to host port 5000
- nginx: host port 80

nginx proxies `/api/` to the backend and all other requests to the frontend.

## Security Notes

- Backend middleware verifies JWTs and database records.
- The frontend route guard verifies sessions through backend endpoints.
- API authorization remains authoritative; frontend route protection is not a substitute for backend checks.
- Keep `.env` files out of source control.
- Use a strong, unique `JWT_SECRET` in production.
- Configure `FRONTEND_URL` to match the deployed frontend origin.
