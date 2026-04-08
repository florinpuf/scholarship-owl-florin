import {
  StudentProfile,
  Program,
  ChecklistItem,
  ReadinessResponse,
  TimelineEvent,
} from "../types/index.js";
import {
  mockProfiles,
  mockPrograms,
  mockChecklistItems,
} from "../data/mockData.js";
import { v4 as uuidv4 } from "uuid";

export class ReadinessService {
  static getReadiness(
    profileId: string,
    programId: string
  ): ReadinessResponse | null {
    const program = mockPrograms.find((p) => p.id === programId);
    if (!program) return null;

    const checklistItems = mockChecklistItems.filter(
      (item) => item.profileId === profileId && item.programId === programId
    );

    const requiredRequirements = program.requirements.filter(
      (req) => req.required
    );

    const completedCount = checklistItems.filter(
      (item) =>
        item.status === "completed" &&
        program.requirements.find((r) => r.id === item.requirementId)?.required
    ).length;

    const missingRequirements = requiredRequirements.filter((req) => {
      const checklistItem = checklistItems.find(
        (item) => item.requirementId === req.id
      );
      return !checklistItem || checklistItem.status !== "completed";
    });

    const readinessScore =
      requiredRequirements.length > 0
        ? Math.round((completedCount / requiredRequirements.length) * 100)
        : 100;

    const nextMilestones = this.getTimeline(profileId, programId)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 5);

    return {
      readinessScore,
      totalRequirements: requiredRequirements.length,
      completedRequirements: completedCount,
      missingRequirements,
      nextMilestones,
    };
  }

  static getTimeline(profileId: string, programId: string): TimelineEvent[] {
    const program = mockPrograms.find((p) => p.id === programId);
    if (!program) return [];

    const checklistItems = mockChecklistItems.filter(
      (item) => item.profileId === profileId && item.programId === programId
    );

    const today = new Date();
    const events: TimelineEvent[] = [];

    checklistItems.forEach((item) => {
      const requirement = program.requirements.find(
        (r) => r.id === item.requirementId
      );
      if (!requirement) return;

      const dueDate = new Date(item.dueDate);
      const daysUntilDue = Math.ceil(
        (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
      );

      let status: "upcoming" | "due-soon" | "overdue" | "completed";
      if (item.status === "completed") {
        status = "completed";
      } else if (daysUntilDue < 0) {
        status = "overdue";
      } else if (daysUntilDue <= 7) {
        status = "due-soon";
      } else {
        status = "upcoming";
      }

      events.push({
        id: uuidv4(),
        profileId,
        programId,
        title: requirement.title,
        date: item.dueDate,
        status,
        relatedRequirementId: requirement.id,
        type: "deadline",
      });
    });

    // Add application deadline as a milestone
    events.push({
      id: uuidv4(),
      profileId,
      programId,
      title: `${program.name} Application Deadline`,
      date: program.applicationDeadline,
      status:
        new Date(program.applicationDeadline) < today ? "overdue" : "upcoming",
      type: "milestone",
    });

    return events;
  }

  static createChecklist(
    profileId: string,
    programId: string
  ): ChecklistItem[] {
    // Verify profile and program exist
    const profile = mockProfiles.find((p) => p.id === profileId);
    const program = mockPrograms.find((p) => p.id === programId);

    if (!profile || !program) return [];

    // Remove existing checklist items for this profile-program pair
    const indicesToRemove = mockChecklistItems
      .map((item, idx) =>
        item.profileId === profileId && item.programId === programId ? idx : -1
      )
      .filter((idx) => idx !== -1);

    for (let i = indicesToRemove.length - 1; i >= 0; i--) {
      mockChecklistItems.splice(indicesToRemove[i], 1);
    }

    // Create new checklist items
    const newItems: ChecklistItem[] = program.requirements.map((req) => {
      const dueDate = new Date(
        new Date(program.applicationDeadline).getTime() -
          req.dueOffsetDays * 24 * 60 * 60 * 1000
      );

      const item: ChecklistItem = {
        id: uuidv4(),
        profileId,
        programId,
        requirementId: req.id,
        status: "pending",
        dueDate: dueDate.toISOString().split("T")[0],
        notes: "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      mockChecklistItems.push(item);
      return item;
    });

    return newItems;
  }

  static updateChecklistItem(
    profileId: string,
    requirementId: string,
    programId: string,
    status: string,
    notes: string
  ): ChecklistItem | null {
    const item = mockChecklistItems.find(
      (i) =>
        i.profileId === profileId &&
        i.requirementId === requirementId &&
        i.programId === programId
    );

    if (!item) return null;

    item.status = status as any;
    item.notes = notes;
    item.updatedAt = new Date().toISOString();

    if (status === "completed") {
      item.completedAt = new Date().toISOString();
    }

    return item;
  }
}

export class ProgramService {
  static listPrograms(
    filters?: { degreeType?: string; search?: string },
    pagination?: { skip?: number; limit?: number }
  ): { programs: Program[]; total: number } {
    let filtered = [...mockPrograms];

    if (filters?.degreeType) {
      filtered = filtered.filter((p) => p.degreeType === filters.degreeType);
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.school?.toLowerCase().includes(search) ||
          p.description?.toLowerCase().includes(search)
      );
    }

    const total = filtered.length;
    const skip = pagination?.skip || 0;
    const limit = pagination?.limit || 10;

    return {
      programs: filtered.slice(skip, skip + limit),
      total,
    };
  }

  static getProgram(id: string): Program | null {
    return mockPrograms.find((p) => p.id === id) || null;
  }
}

export class ProfileService {
  static createProfile(input: {
    name: string;
    email: string;
    educationLevel: string;
    gpa: number;
    testScores: { type: string; score: number }[];
    targetTerm: string;
  }): StudentProfile {
    const profile: StudentProfile = {
      id: uuidv4(),
      name: input.name,
      email: input.email,
      educationLevel: input.educationLevel as any,
      gpa: input.gpa,
      testScores: input.testScores,
      targetTerm: input.targetTerm,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockProfiles.push(profile);
    return profile;
  }

  static updateProfile(
    id: string,
    input: Partial<StudentProfile>
  ): StudentProfile | null {
    const profile = mockProfiles.find((p) => p.id === id);
    if (!profile) return null;

    Object.assign(profile, input, { updatedAt: new Date().toISOString() });
    return profile;
  }

  static getProfile(id: string): StudentProfile | null {
    return mockProfiles.find((p) => p.id === id) || null;
  }

  static listProfiles(): StudentProfile[] {
    return mockProfiles;
  }
}
