# Project Structure

This document describes the complete file structure of the Scholarship Owl project.

## Root Directory

```
scholarship-owl/
├── backend/                    # Express.js API server
├── frontend/                   # Nuxt 3 web application
├── .gitignore                  # Git ignore rules
├── API_DOCS.md                 # API documentation with examples
├── ARCHITECTURE.md             # Architecture and design decisions
├── DEPLOYMENT.md               # Deployment guide and instructions
├── README.md                   # Main documentation
├── docker-compose.yml          # Docker Compose configuration
└── setup.sh                    # Quick setup script
```

## Backend Structure

```
backend/
├── src/
│   ├── server.ts               # Main Express server entry point
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces and types
│   ├── routes/
│   │   ├── programs.ts         # GET /programs, /programs/:id
│   │   ├── profiles.ts         # Profile CRUD endpoints
│   │   └── checklists.ts       # Checklist and readiness endpoints
│   ├── services/
│   │   ├── index.ts            # Business logic services
│   │   └── index.test.ts       # Service unit tests
│   └── data/
│       └── mockData.ts         # Mock data and initialization
├── .eslintrc.json              # ESLint configuration
├── .gitignore                  # Backend-specific git ignore
├── Dockerfile                  # Docker image for backend
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
└── vitest.config.ts            # Vitest testing configuration
```

## Frontend Structure

```
frontend/
├── pages/                      # Route pages
│   ├── index.vue               # Home page
│   ├── profile.vue             # Student profile form
│   ├── programs.vue            # Program catalog
│   └── program/
│       └── [id].vue            # Program details and dashboard
├── components/                 # Vue components (can be expanded)
├── composables/
│   └── useApi.ts               # API client composable
├── layouts/
│   └── default.vue             # Main layout
├── assets/
│   └── main.css                # Global styles and Tailwind
├── utils/                      # Utility functions directory
├── app.vue                     # Root component
├── nuxt.config.ts              # Nuxt configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── .eslintrc.json              # ESLint configuration
├── .gitignore                  # Frontend-specific git ignore
├── .prettierrc                 # Prettier configuration
├── Dockerfile                  # Docker image for frontend
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
└── vitest.config.ts            # Vitest testing configuration
```

## Configuration Files

### Root
- `.gitignore` - Ignores node_modules, .env, .DS_Store, etc.
- `docker-compose.yml` - Defines backend and frontend services

### Backend
- `package.json` - Express, TypeScript, testing dependencies
- `tsconfig.json` - Strict TypeScript compiler options
- `.eslintrc.json` - ESLint rules for code quality
- `vitest.config.ts` - Test runner configuration
- `Dockerfile` - Multi-stage build for production

### Frontend
- `package.json` - Nuxt, Tailwind, Vue dependencies
- `tsconfig.json` - TypeScript configuration extending Nuxt defaults
- `nuxt.config.ts` - Nuxt modules and runtime config
- `tailwind.config.ts` - Tailwind theme customization
- `.eslintrc.json` - Vue 3 specific ESLint rules
- `.prettierrc` - Code formatting rules
- `vitest.config.ts` - Test configuration with jsdom
- `Dockerfile` - Development-focused for hot reload

## Documentation Files

- `README.md` - Main project documentation
- `API_DOCS.md` - Complete API documentation with examples
- `ARCHITECTURE.md` - Design decisions and architecture overview
- `DEPLOYMENT.md` - Deployment instructions for various platforms

## Key Files by Purpose

### API Endpoints
- Backend: `backend/src/routes/` - Express route handlers
- Frontend: `frontend/composables/useApi.ts` - API client

### Business Logic
- Backend: `backend/src/services/index.ts` - All service functions
- Mock Data: `backend/src/data/mockData.ts` - Sample data

### UI Pages
- Index: `frontend/pages/index.vue` - Landing page
- Profile: `frontend/pages/profile.vue` - Student onboarding
- Programs: `frontend/pages/programs.vue` - Program browsing
- Dashboard: `frontend/pages/program/[id].vue` - Main interface

### Styling
- Tailwind: `frontend/tailwind.config.ts` - Custom theme
- Global CSS: `frontend/assets/main.css` - Tailwind setup + custom components
- Layout: `frontend/layouts/default.vue` - Page wrapper

### Testing
- Backend: `backend/src/services/index.test.ts` - Service tests
- Config: `backend/vitest.config.ts` and `frontend/vitest.config.ts`

### Scripts
- Setup: `setup.sh` - Automated dependency installation
- Docker: `docker-compose.yml` - Container orchestration

## Data Flow

### Profile Creation Flow
1. User fills form in `pages/profile.vue`
2. Form submission calls `useApi.createProfile()`
3. API request to `POST /api/profiles`
4. Backend route handler in `routes/profiles.ts`
5. `ProfileService.createProfile()` creates profile
6. Profile stored in `mockData.mockProfiles`
7. Backend returns profile with ID
8. Frontend navigates to program selection

### Program Selection & Dashboard
1. User navigates to `pages/program/[id].vue`
2. Loads programs list via `useApi.listPrograms()`
3. Loads program details via `useApi.getProgram(id)`
4. Loads profiles list via `useApi.listProfiles()`
5. User selects profile
6. Creates checklist via `useApi.createChecklist()`
7. Backend creates items for all requirements
8. Loads readiness via `useApi.getReadiness()`
9. Dashboard displays with real-time updates
10. User updates item status via `useApi.updateChecklistItem()`
11. Readiness score recalculated immediately

## Type Safety

All TypeScript types defined in `backend/src/types/index.ts`:
- `StudentProfile` - Student data
- `Program` - Program information
- `Requirement` - Individual requirement
- `ChecklistItem` - Student's progress
- `TimelineEvent` - Milestone or deadline
- `ReadinessResponse` - Dashboard data

## File Count Summary

- **Total files**: ~40+
- **TypeScript files**: ~15
- **Vue files**: 5
- **Configuration files**: 12
- **Documentation files**: 4
- **Docker files**: 3
- **Package files**: 2

## Installation Quick Reference

```bash
# All dependencies at once
./setup.sh

# Or manually:
cd backend && npm install
cd ../frontend && npm install

# Development
cd backend && npm run dev          # Terminal 1
cd frontend && npm run dev         # Terminal 2

# Testing
cd backend && npm test
cd frontend && npm test

# Building
cd backend && npm run build
cd frontend && npm run build
```
