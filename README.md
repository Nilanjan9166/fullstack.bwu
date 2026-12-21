# Fit Buddy

Pure JavaScript (`.js` / `.jsx`) full-stack fitness & partner-training web application with separated **`frontend/`** and **`backend/`** folders.

## Project Structure

```text
├── frontend/                  # React 19 + Tailwind CSS v4 + Vite UI
│   ├── main.jsx               # React root entry point
│   ├── App.jsx                # Main shell, guest localStorage + Firebase sync
│   ├── index.css              # Design tokens & global styles
│   ├── assets/images/         # Studio photography
│   ├── components/            # Navbar, Hero, Programs, Builder, Schedule, Macros, Trial, LoginPage, Footer
│   ├── data/fitBuddyData.js   # Client catalog & image references
│   └── services/
│       ├── api.js             # REST client calling /api/* backend endpoints
│       ├── firebaseClient.js  # Firebase App, GoogleAuthProvider & Firestore setup
│       └── firebaseSync.js    # Firestore read/write helpers & validation sanitizers
│
├── backend/                   # Node.js + Express 4 REST API
│   ├── server.js              # Express entry point (mounts /api, download headers, Vite dev middleware / dist)
│   ├── config/appConfig.js    # Server environment settings
│   ├── data/catalog.js        # Authoritative programs, exercises, schedule & outcomes
│   ├── routes/api.js          # REST endpoints (/api/health, /api/programs, /api/exercises, /api/schedule, /api/macros/calculate, /api/trials)
│   └── utils/validation.js    # Input sanitization, validation & Mifflin-St Jeor calculation
│
├── firestore.rules            # Cloud Firestore security rules (deployed via Firebase)
├── firebase-blueprint.json    # Firestore schema blueprint
├── firebase-applet-config.json # Firebase client configuration
├── public/                    # Project report HTML, PDF, and downloadable ZIP
├── vite.config.js             # Vite config (copies frontend/assets -> dist/frontend/assets)
└── index.html                 # HTML entry loading /frontend/main.jsx
```

## API Endpoints (`backend/routes/api.js`)

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Backend health check |
| `GET` | `/api/overview` | Hero image metadata, metrics & member results |
| `GET` | `/api/programs?category=...` | List / filter training programs |
| `GET` | `/api/programs/:id` | Single program details |
| `GET` | `/api/exercises?group=...` | List / filter 12-movement exercise library |
| `GET` | `/api/schedule?day=...` | List / filter weekly studio schedule |
| `POST` | `/api/macros/calculate` | Compute BMR, TDEE, and daily macro targets |
| `POST` | `/api/trials` | Validate and register a 14-day partner trial request |

## Commands

- **Install dependencies:** `npm install`
- **Development (Express API + Vite frontend on port 3000):** `npm run dev`
- **Build frontend:** `npm run build`
- **Production server:** `NODE_ENV=production npm start`
- **Security rules audit:** `npx eslint firestore.rules`
