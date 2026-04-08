import { StudentProfile, Program, ChecklistItem } from "../types/index.js";
import { v4 as uuidv4 } from "uuid";

export const mockPrograms: Program[] = [
  {
    id: "prog-001",
    name: "Master of Business Administration",
    degreeType: "masters",
    school: "Harvard Business School",
    description: "Full-time MBA program with focus on leadership and innovation",
    applicationDeadline: new Date(new Date().getFullYear(), 2, 31).toISOString().split("T")[0], // March 31
    requirements: [
      {
        id: "req-001",
        type: "transcript",
        title: "Official Transcripts",
        description: "Transcripts from all colleges/universities attended",
        dueOffsetDays: 30,
        required: true,
        evidenceType: "document",
      },
      {
        id: "req-002",
        type: "testScore",
        title: "GMAT Score",
        description: "GMAT exam score (minimum 500, target 700+)",
        dueOffsetDays: 14,
        required: true,
        evidenceType: "certificate",
      },
      {
        id: "req-003",
        type: "essay",
        title: "Application Essays",
        description: "3 essays (500 words each) about career goals and leadership",
        dueOffsetDays: 0,
        required: true,
        evidenceType: "document",
      },
      {
        id: "req-004",
        type: "letterOfRecommendation",
        title: "Letters of Recommendation",
        description: "2 letters from professional supervisors",
        dueOffsetDays: 7,
        required: true,
        evidenceType: "document",
      },
      {
        id: "req-005",
        type: "resume",
        title: "Resume",
        description: "Updated professional resume",
        dueOffsetDays: 0,
        required: true,
        evidenceType: "document",
      },
      {
        id: "req-006",
        type: "interview",
        title: "Interview",
        description: "Virtual or in-person interview with admissions",
        dueOffsetDays: -7,
        required: false,
        evidenceType: "note",
      },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: "prog-002",
    name: "Master of Science in Computer Science",
    degreeType: "masters",
    school: "Stanford University",
    description: "Graduate program in computer science with research opportunities",
    applicationDeadline: new Date(new Date().getFullYear(), 11, 15).toISOString().split("T")[0], // Dec 15
    requirements: [
      {
        id: "req-007",
        type: "transcript",
        title: "Official Transcripts",
        description: "Transcripts from all colleges/universities attended",
        dueOffsetDays: 30,
        required: true,
        evidenceType: "document",
      },
      {
        id: "req-008",
        type: "testScore",
        title: "GRE Scores",
        description: "GRE exam scores in Quantitative and Verbal reasoning",
        dueOffsetDays: 14,
        required: true,
        evidenceType: "certificate",
      },
      {
        id: "req-009",
        type: "letterOfRecommendation",
        title: "Letters of Recommendation",
        description: "3 letters from professors or research advisors",
        dueOffsetDays: 7,
        required: true,
        evidenceType: "document",
      },
      {
        id: "req-010",
        type: "portfolio",
        title: "Research or Project Portfolio",
        description: "Links or documents showcasing your technical projects",
        dueOffsetDays: 0,
        required: false,
        evidenceType: "link",
      },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: "prog-003",
    name: "Bachelor of Science in Engineering",
    degreeType: "bachelor",
    school: "MIT",
    description: "Undergraduate engineering program with hands-on learning",
    applicationDeadline: new Date(new Date().getFullYear(), 0, 1).toISOString().split("T")[0], // Jan 1
    requirements: [
      {
        id: "req-011",
        type: "transcript",
        title: "High School Transcripts",
        description: "Official transcripts from high school",
        dueOffsetDays: 30,
        required: true,
        evidenceType: "document",
      },
      {
        id: "req-012",
        type: "testScore",
        title: "SAT Scores",
        description: "SAT exam scores (or ACT equivalent)",
        dueOffsetDays: 21,
        required: true,
        evidenceType: "certificate",
      },
      {
        id: "req-013",
        type: "essay",
        title: "Personal Statement",
        description: "Essay about your interest in engineering",
        dueOffsetDays: 7,
        required: true,
        evidenceType: "document",
      },
      {
        id: "req-014",
        type: "letterOfRecommendation",
        title: "Counselor Recommendation",
        description: "Letter from school counselor",
        dueOffsetDays: 14,
        required: true,
        evidenceType: "document",
      },
      {
        id: "req-015",
        type: "proof-of-citizenship",
        title: "Proof of Citizenship",
        description: "Passport or citizenship documentation",
        dueOffsetDays: 0,
        required: false,
        evidenceType: "document",
      },
    ],
    createdAt: new Date().toISOString(),
  },
];

export const mockProfiles: StudentProfile[] = [
  {
    id: "prof-001",
    name: "Alice Johnson",
    email: "alice@example.com",
    educationLevel: "bachelor",
    gpa: 3.85,
    testScores: [
      {
        type: "SAT",
        score: 1490,
      },
    ],
    targetTerm: "Fall 2024",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const mockChecklistItems: ChecklistItem[] = [];

export const initializeMockData = () => {
  // Clear existing items
  mockChecklistItems.length = 0;

  // Create checklist items for the first profile and first program
  mockPrograms[0].requirements.forEach((req) => {
    mockChecklistItems.push({
      id: uuidv4(),
      profileId: "prof-001",
      programId: "prog-001",
      requirementId: req.id,
      status: Math.random() > 0.6 ? "completed" : "pending",
      dueDate: new Date(
        new Date(mockPrograms[0].applicationDeadline).getTime() -
          req.dueOffsetDays * 24 * 60 * 60 * 1000
      )
        .toISOString()
        .split("T")[0],
      notes: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  });
};

// Initialize on module load
initializeMockData();
