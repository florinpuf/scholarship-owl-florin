# API Documentation

## Base URL
```
http://localhost:3001/api
```

## Endpoints

### Programs

#### List Programs
```http
GET /api/programs?search=MBA&degreeType=masters&skip=0&limit=10
```

**Query Parameters:**
- `search` (optional): Search term for program name, school, or description
- `degreeType` (optional): Filter by degree type (associate, bachelor, masters, phd)
- `skip` (optional, default: 0): Number of results to skip for pagination
- `limit` (optional, default: 10): Maximum number of results to return

**Response:**
```json
{
  "total": 1,
  "programs": [
    {
      "id": "prog-001",
      "name": "Master of Business Administration",
      "school": "Harvard Business School",
      "degreeType": "masters",
      "description": "Full-time MBA program with focus on leadership",
      "applicationDeadline": "2024-03-31",
      "requirements": [
        {
          "id": "req-001",
          "type": "transcript",
          "title": "Official Transcripts",
          "description": "Transcripts from all colleges/universities attended",
          "dueOffsetDays": 30,
          "required": true,
          "evidenceType": "document"
        }
      ],
      "createdAt": "2024-04-08T10:00:00Z"
    }
  ]
}
```

#### Get Program
```http
GET /api/programs/:id
```

**Response:**
```json
{
  "id": "prog-001",
  "name": "Master of Business Administration",
  // ... same as above
}
```

---

### Profiles

#### Create Profile
```http
POST /api/profiles
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "educationLevel": "bachelor",
  "gpa": 3.8,
  "testScores": [
    {
      "type": "GMAT",
      "score": 700
    }
  ],
  "targetTerm": "Fall 2024"
}
```

**Response:**
```json
{
  "id": "prof-123",
  "name": "John Doe",
  "email": "john@example.com",
  "educationLevel": "bachelor",
  "gpa": 3.8,
  "testScores": [
    {
      "type": "GMAT",
      "score": 700
    }
  ],
  "targetTerm": "Fall 2024",
  "createdAt": "2024-04-08T10:00:00Z",
  "updatedAt": "2024-04-08T10:00:00Z"
}
```

#### Get Profile
```http
GET /api/profiles/:id
```

**Response:**
```json
{
  "id": "prof-123",
  // ... same as above
}
```

#### Update Profile
```http
PUT /api/profiles/:id
Content-Type: application/json

{
  "gpa": 3.9,
  "testScores": [
    {
      "type": "GMAT",
      "score": 750
    }
  ]
}
```

**Response:**
```json
{
  "id": "prof-123",
  // ... updated profile
}
```

#### List All Profiles
```http
GET /api/profiles
```

**Response:**
```json
[
  {
    "id": "prof-123",
    // ... profile data
  }
]
```

---

### Checklists

#### Create Checklist
```http
POST /api/checklists
Content-Type: application/json

{
  "profileId": "prof-123",
  "programId": "prog-001"
}
```

**Response:**
```json
{
  "profileId": "prof-123",
  "programId": "prog-001",
  "message": "Checklist created successfully",
  "items": [
    {
      "id": "item-001",
      "profileId": "prof-123",
      "programId": "prog-001",
      "requirementId": "req-001",
      "status": "pending",
      "dueDate": "2024-02-29",
      "notes": "",
      "createdAt": "2024-04-08T10:00:00Z",
      "updatedAt": "2024-04-08T10:00:00Z"
    }
  ]
}
```

#### Get Readiness
```http
GET /api/checklists/:profileId/:programId/readiness
```

**Response:**
```json
{
  "readinessScore": 75,
  "totalRequirements": 5,
  "completedRequirements": 4,
  "missingRequirements": [
    {
      "id": "req-004",
      "type": "interview",
      "title": "Interview",
      "description": "Virtual or in-person interview with admissions",
      "dueOffsetDays": -7,
      "required": false,
      "evidenceType": "note"
    }
  ],
  "nextMilestones": [
    {
      "id": "milestone-001",
      "profileId": "prof-123",
      "programId": "prog-001",
      "title": "Official Transcripts",
      "date": "2024-02-29",
      "status": "due-soon",
      "relatedRequirementId": "req-001",
      "type": "deadline"
    }
  ]
}
```

#### Get Timeline
```http
GET /api/checklists/:profileId/:programId/timeline
```

**Response:**
```json
{
  "profileId": "prof-123",
  "programId": "prog-001",
  "events": [
    {
      "id": "event-001",
      "profileId": "prof-123",
      "programId": "prog-001",
      "title": "Official Transcripts",
      "date": "2024-02-29",
      "status": "due-soon",
      "relatedRequirementId": "req-001",
      "type": "deadline"
    },
    {
      "id": "event-002",
      "profileId": "prof-123",
      "programId": "prog-001",
      "title": "Master of Business Administration Application Deadline",
      "date": "2024-03-31",
      "status": "upcoming",
      "type": "milestone"
    }
  ]
}
```

#### Update Checklist Item
```http
PUT /api/checklists/:profileId/:programId/items/:requirementId
Content-Type: application/json

{
  "status": "completed",
  "notes": "Submitted via university portal"
}
```

**Response:**
```json
{
  "id": "item-001",
  "profileId": "prof-123",
  "programId": "prog-001",
  "requirementId": "req-001",
  "status": "completed",
  "dueDate": "2024-02-29",
  "notes": "Submitted via university portal",
  "completedAt": "2024-04-08T14:30:00Z",
  "createdAt": "2024-04-08T10:00:00Z",
  "updatedAt": "2024-04-08T14:30:00Z"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Missing required fields: name, email, educationLevel, gpa, targetTerm"
}
```

### 404 Not Found
```json
{
  "error": "Profile not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Failed to create profile"
}
```

---

## Status Codes

- `200 OK` - Successful GET or PUT request
- `201 Created` - Successful POST request that created a resource
- `400 Bad Request` - Invalid input or missing required fields
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

---

## Notes

- All timestamps are in ISO 8601 format (UTC)
- GPA must be between 0 and 4.0
- Valid checklist item statuses: "pending", "in-progress", "completed"
- Valid requirement types: "transcript", "testScore", "essay", "letterOfRecommendation", "resume", "interview", "portfolio", "proof-of-citizenship"
- Due dates are automatically calculated as: `applicationDeadline - dueOffsetDays`
