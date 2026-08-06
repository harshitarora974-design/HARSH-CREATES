# HarshCreates — Custom Website Development & Digital Portfolios

**HarshCreates** is a full-stack web application and portfolio platform for **Harshit Kumar**, a web creator based in Sardulgarh, Mansa, Punjab. The platform showcases custom web development services for local businesses, restaurants, creators, and professionals, and features an integrated client portal and administrative dashboard.

---

## Key Features

- **Services Showcase**: Information on custom business websites, digital restaurant menus with WhatsApp ordering integration, portfolio sites, and web apps.
- **Client Inquiry Portal**: Guided interactive form for prospective clients to submit project scope, feature requirements, and budget preferences.
- **Customer Dashboard**: Real-time status tracking for clients to view submitted project requests, view administrator notes, and update contact details.
- **Admin Control Panel**: Centralized management panel for viewing inquiries, filtering client requests, updating project statuses, and reviewing registered users.
- **Multi-Provider Authentication**: Secure user registration and login supporting Google Single Sign-On (SSO) and Email/Password with password resets.

---

## Technology Stack

### Frontend
- **Framework**: React 19 with TypeScript & Vite
- **Styling**: Tailwind CSS v4 with custom dark typography and responsive grid design
- **Icons**: Lucide React
- **Animations**: Motion

### Backend
- **Server**: Node.js & Express with CommonJS build compilation via `esbuild`
- **Security**: Helmet, Express Rate Limiting, input validation using Zod
- **Authentication**: Firebase Authentication (Client Web SDK & Server Admin SDK token verification)

### Database & Storage
- **Relational Database**: PostgreSQL with Drizzle ORM
- **Cloud Database / Auth**: Firestore & Firebase Authentication

---

## Local Development Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or bun
- PostgreSQL database instance
- Firebase project configuration

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd harshcreates
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and fill in your environment values:
   ```bash
   cp .env.example .env
   ```

   Ensure the following environment variables are configured:
   - `ADMIN_EMAIL`: Centralized admin email address (e.g. `harshitarora974@gmail.com`)
   - `SQL_HOST`, `SQL_PORT`, `SQL_USER`, `SQL_PASSWORD`, `SQL_DB_NAME`: Database connection parameters
   - `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`: Server-side Firebase Admin credentials
   - `VITE_FIREBASE_*`: Public Firebase Web SDK configuration

4. **Initialize Database Schema**:
   ```bash
   npx drizzle-kit push
   ```

5. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Access the application locally at `http://localhost:3000`.

---

## Production Build & Deployment

To compile the project for production:

```bash
npm run build
```

This runs Vite build for the frontend assets into `dist/` and bundles `server.ts` into a CommonJS server script (`dist/server.cjs`).

To start the production server:

```bash
npm run start
```

---

## Project Structure

```
├── src/
│   ├── components/         # UI components (Navbar, Hero, Services, Dashboards, Forms)
│   ├── context/            # AuthContext for state and session management
│   ├── db/                 # Drizzle ORM schema and user/inquiry database queries
│   ├── lib/                # Firebase Web SDK and Admin SDK initializations
│   ├── middleware/         # Express authentication and authorization middleware
│   ├── config.ts           # Admin email and server configuration constants
│   ├── App.tsx             # Main React entry component
│   └── main.tsx            # React DOM mounting point
├── server.ts               # Express API backend & Vite dev server entry point
├── drizzle.config.ts       # Drizzle Kit ORM migration configuration
└── firebase-applet-config.json # Firebase Web client configuration
```

---

## License

Copyright © 2026 Harshit Kumar (HarshCreates). All rights reserved.
