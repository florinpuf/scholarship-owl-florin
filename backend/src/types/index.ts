export type EducationLevel = "highSchool" | "some-college" | "associate" | "bachelor" | "masters" | "phd";
export type DegreeType = "associate" | "bachelor" | "masters" | "phd";
export type RequirementType =
  | "transcript"
  | "testScore"
  | "essay"
  | "letterOfRecommendation"
  | "resume"
  | "interview"
  | "portfolio"
  | "proof-of-citizenship";
export type EvidenceType = "document" | "link" | "note" | "certificate";
export type ChecklistItemStatus = "pending" | "in-progress" | "completed";

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  educationLevel: EducationLevel;
  gpa: number;
  testScores: {
    type: string; // "SAT", "ACT", "GRE", etc.
    score: number;
  }[];
  targetTerm: string; // e.g., "Fall 2024", "Spring 2025"
  createdAt: string;
  updatedAt: string;
}

export interface Requirement {
  id: string;
  type: RequirementType;
  title: string;
  description: string;
  dueOffsetDays: number; // Days before application deadline
  required: boolean;
  evidenceType: EvidenceType;
}

export interface Program {
  id: string;
  name: string;
  degreeType: DegreeType;
  applicationDeadline: string; // ISO date string
  requirements: Requirement[];
  description?: string;
  school?: string;
  createdAt: string;
}

export interface ChecklistItem {
  id: string;
  profileId: string;
  programId: string;
  requirementId: string;
  status: ChecklistItemStatus;
  dueDate: string; // ISO date string
  notes: string;
  completedAt?: string; // ISO date string
  createdAt: string;
  updatedAt: string;
}

export interface TimelineEvent {
  id: string;
  profileId: string;
  programId: string;
  title: string;
  date: string; // ISO date string
  status: "upcoming" | "due-soon" | "overdue" | "completed";
  relatedRequirementId?: string;
  type: "milestone" | "deadline";
}

export interface ReadinessResponse {
  readinessScore: number; // 0-100
  totalRequirements: number;
  completedRequirements: number;
  missingRequirements: Requirement[];
  nextMilestones: TimelineEvent[];
}
