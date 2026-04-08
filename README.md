# Scholarship Owl 🦉

A full-stack application that helps students understand their readiness for higher education programs by providing tailored checklists, readiness scores, and timeline tracking.

## Features

- **Student Profiles**: Create and manage student profiles with education level, GPA, and test scores
- **Program Catalog**: Browse and filter programs by degree type and search
- **Smart Checklists**: Automatically generated checklists tailored to each program with due dates computed from application deadlines
- **Readiness Dashboard**: 
  - Real-time readiness score (0-100%)
  - Progress tracking (completed/total requirements)
  - Missing requirements callout
  - Interactive checklist with immediate updates
  - Timeline view with chronological milestones
- **Status Tracking**: Mark items complete and see immediate updates to readiness scores
- **Timeline View**: Visualize all upcoming deadlines and milestones

## Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Testing**: Vitest
- **Code Quality**: ESLint, Prettier

### Frontend
- **Framework**: Nuxt 3 with Vue 3
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **UI Components**: Headless UI
- **Testing**: Vitest

## Project Structure

```
scholarship-owl/
├── backend/              # Express API
│   ├── src/
│   │   ├── server.ts    # Main Express server
│   │   ├── types/       # TypeScript interfaces
│   │   ├── services/    # Business logic
│   │   ├── routes/      # API endpoints
│   │   ├── data/        # Mock data
│   │   └── services/    # Service tests
│   ├── package.json
│   ├── tsconfig.json
│   └── .eslintrc.json
├── frontend/            # Nuxt 3 UI
│   ├── pages/           # Application pages
│   ├── components/      # Vue components
│   ├── composables/     # Composables (API client)
│   ├── layouts/         # Layout templates
│   ├── utils/           # Utility functions
│   ├── nuxt.config.ts
│   ├── package.json
│   └── app.vue          # Root component
└── README.md            # This file
```

## Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn

### Setup & Run

#### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in separate terminal)
cd frontend
npm install
```

#### 2. Start the Backend Server

```bash
cd backend
npm run dev
```

The API will start at `http://localhost:3001/api`

#### 3. Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The UI will be available at `http://localhost:3000`

#### 4. Access the Application

Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Programs
- `GET /api/programs` - List programs with optional filters
- `GET /api/programs/:id` - Get program details

### Profiles
- `POST /api/profiles` - Create a new student profile
- `GET /api/profiles/:id` - Get profile details
- `PUT /api/profiles/:id` - Update profile
- `GET /api/profiles` - List all profiles

### Checklists
- `POST /api/checklists` - Create checklist for profile + program
- `GET /api/checklists/:profileId/:programId/readiness` - Get readiness data
- `GET /api/checklists/:profileId/:programId/timeline` - Get timeline events
- `PUT /api/checklists/:profileId/:programId/items/:requirementId` - Update checklist item

## Data Model

### StudentProfile
```typescript
{
  id: string;
  name: string;
  email: string;
  educationLevel: "highSchool" | "some-college" | "associate" | "bachelor" | "masters" | "phd";
  gpa: number;
  testScores: { type: string; score: number }[];
  targetTerm: string;
  createdAt: string;
  updatedAt: string;
}
```

### Program
```typescript
{
  id: string;
  name: string;
  school: string;
  degreeType: "associate" | "bachelor" | "masters" | "phd";
  applicationDeadline: string;
  description: string;
  requirements: Requirement[];
  createdAt: string;
}
```

### Requirement
```typescript
{
  id: string;
  type: "transcript" | "testScore" | "essay" | "letterOfRecommendation" | "resume" | "interview" | "portfolio" | "proof-of-citizenship";
  title: string;
  description: string;
  dueOffsetDays: number; // Days before application deadline
  required: boolean;
  evidenceType: "document" | "link" | "note" | "certificate";
}
```

### ChecklistItem
```typescript
{
  id: string;
  profileId: string;
  programId: string;
  requirementId: string;
  status: "pending" | "in-progress" | "completed";
  dueDate: string;
  notes: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}
```

## Testing

### Backend Tests
```bash
cd backend
npm test              # Run tests
npm run test:ui       # Run tests with UI
```

Tests cover:
- Profile service (create, get, update, list)
- Program service (list with filters, get)
- Readiness service (calculation, checklist creation, timeline generation)

### Frontend Tests (Placeholder)
```bash
cd frontend
npm test              # Run tests
npm run test:ui       # Run tests with UI
```

## Computation Rules

### Readiness Score Calculation
```
readiness_score = (completed_required_requirements / total_required_requirements) * 100
```

### Due Date Computation
```
item_due_date = program_application_deadline - requirement_due_offset_days
```

### Missing Requirements
Requirements are considered "missing" if:
- No checklist item exists for the requirement, OR
- The checklist item status is not "completed" AND the requirement is marked as required

### Timeline Status
- **Completed**: When checklist item status = "completed"
- **Overdue**: When due date < today
- **Due Soon**: When due date is within 7 days
- **Upcoming**: When due date is more than 7 days away

## Development Workflow

### Code Quality
```bash
# Backend
cd backend
npm run lint          # Run ESLint
npm run type-check    # Run TypeScript compiler

# Frontend
cd frontend
npm run lint          # Run ESLint
```

### Build for Production

```bash
# Backend
cd backend
npm run build
npm run start         # Runs from dist/server.js

# Frontend
cd frontend
npm run build
npm run preview       # Preview production build
```

## Mock Data

The application comes with pre-seeded mock data:
- **3 Programs**: MBA, MS Computer Science, BS Engineering
- **1 Student Profile**: Alice Johnson
- **Auto-generated Checklists**: Randomly initialized items for demo purposes

To reset mock data, restart the backend server.

## Tradeoffs & Future Improvements

### Current Tradeoffs
1. **In-Memory Storage**: Using in-memory mock data instead of a database for simplicity
   - *Improvement*: Implement SQLite or PostgreSQL persistence
2. **No Authentication**: No user authentication or authorization
   - *Improvement*: Add JWT-based auth, role-based access control
3. **Limited Validation**: Basic input validation only
   - *Improvement*: Add comprehensive schema validation (Zod/Joi)
4. **No File Uploads**: Evidence documents not stored
   - *Improvement*: Integrate file storage (S3, cloud storage)
5. **Single Profile View**: No support for multiple concurrent programs comparison
   - *Improvement*: Add multi-program comparison feature
6. **No Persistence Between Sessions**: Frontend state resets on page refresh
   - *Improvement*: Add persistent client state management (Pinia)

### Stretch Features Not Implemented
1. **Multiple Programs**: Compare readiness across multiple programs
2. **Counselor Notes**: Add notes per requirement visible to counselors
3. **Reminders**: Email/push notifications for upcoming deadlines
4. **Program Recommendations**: Suggest programs based on student profile
5. **Commenting System**: Collaborative notes between student and counselor
6. **Export Features**: Export checklist to PDF, timeline to calendar
7. **Analytics Dashboard**: Track application completion rates by program

### Technical Improvements
1. **Error Handling**: Add comprehensive error boundaries and user feedback
2. **Loading States**: More granular loading states for better UX
3. **Caching**: Implement client-side caching of program and profile data
4. **Pagination**: Add pagination for large program lists
5. **Sorting Options**: Add sorting by deadline, degree type, etc.
6. **Search**: Implement advanced search with fuzzy matching
7. **Accessibility**: Improve ARIA labels and keyboard navigation
8. **Mobile Responsiveness**: Currently responsive but could be optimized further
9. **E2E Testing**: Add Playwright tests for full user flows
10. **CI/CD**: Add GitHub Actions for automated testing and deployment

## Environment Variables

### Backend
```
PORT=3001                   # API server port
NODE_ENV=development        # Environment
```

### Frontend
```
NUXT_PUBLIC_API_BASE=http://localhost:3001/api   # Backend API URL
```

## Deployment

### Backend Deployment (Vercel/Railway/Heroku)
```bash
cd backend
npm run build
npm start
```

### Frontend Deployment (Vercel/Netlify)
```bash
cd frontend
npm run build
```

## Known Limitations

1. Data is not persisted between server restarts
2. No concurrent user support
3. No rate limiting on API endpoints
4. No logging system
5. Limited error messages for debugging
6. No pagination on program list
7. Timeline only shows next 5 milestones

## Contributing

This is a demonstration project. For improvements or issues, please create a GitHub issue or pull request.

## License

MIT

## Support

For questions or issues, please refer to the project documentation or create an issue in the repository.
