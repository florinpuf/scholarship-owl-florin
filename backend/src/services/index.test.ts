import { describe, it, expect, beforeEach } from "vitest";
import { ReadinessService, ProgramService, ProfileService } from "../services/index.js";
import { initializeMockData, mockProfiles, mockPrograms } from "../data/mockData.js";

describe("ProfileService", () => {
  it("should create a new profile", () => {
    const profile = ProfileService.createProfile({
      name: "John Doe",
      email: "john@example.com",
      educationLevel: "bachelor",
      gpa: 3.8,
      testScores: [{ type: "SAT", score: 1450 }],
      targetTerm: "Fall 2024",
    });

    expect(profile).toBeDefined();
    expect(profile.name).toBe("John Doe");
    expect(profile.email).toBe("john@example.com");
    expect(profile.gpa).toBe(3.8);
  });

  it("should get a profile by id", () => {
    const profile = ProfileService.getProfile(mockProfiles[0].id);
    expect(profile).toBeDefined();
    expect(profile?.name).toBe("Alice Johnson");
  });

  it("should update a profile", () => {
    const updated = ProfileService.updateProfile(mockProfiles[0].id, {
      gpa: 3.9,
    });

    expect(updated).toBeDefined();
    expect(updated?.gpa).toBe(3.9);
  });
});

describe("ProgramService", () => {
  it("should list all programs", () => {
    const result = ProgramService.listPrograms();
    expect(result.total).toBe(mockPrograms.length);
    expect(result.programs.length).toBeGreaterThan(0);
  });

  it("should filter programs by degree type", () => {
    const result = ProgramService.listPrograms({ degreeType: "masters" });
    expect(result.programs.every((p) => p.degreeType === "masters")).toBe(
      true
    );
  });

  it("should search programs by name", () => {
    const result = ProgramService.listPrograms({ search: "MBA" });
    expect(result.programs.length).toBeGreaterThan(0);
    expect(result.programs[0].name).toBe("Master of Business Administration");
  });

  it("should get a program by id", () => {
    const program = ProgramService.getProgram(mockPrograms[0].id);
    expect(program).toBeDefined();
    expect(program?.id).toBe(mockPrograms[0].id);
  });
});

describe("ReadinessService", () => {
  beforeEach(() => {
    initializeMockData();
  });

  it("should calculate readiness score", () => {
    const profileId = mockProfiles[0].id;
    const programId = mockPrograms[0].id;

    const readiness = ReadinessService.getReadiness(profileId, programId);
    expect(readiness).toBeDefined();
    expect(readiness?.readinessScore).toBeGreaterThanOrEqual(0);
    expect(readiness?.readinessScore).toBeLessThanOrEqual(100);
  });

  it("should list missing requirements", () => {
    const profileId = mockProfiles[0].id;
    const programId = mockPrograms[0].id;

    const readiness = ReadinessService.getReadiness(profileId, programId);
    expect(readiness?.missingRequirements).toBeDefined();
  });

  it("should create a checklist for a profile and program", () => {
    const profileId = mockProfiles[0].id;
    const programId = mockPrograms[1].id;

    const items = ReadinessService.createChecklist(profileId, programId);
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => item.profileId === profileId)).toBe(true);
    expect(items.every((item) => item.programId === programId)).toBe(true);
  });

  it("should update a checklist item status", () => {
    const profileId = mockProfiles[0].id;
    const programId = mockPrograms[0].id;

    // Get a requirement
    const program = mockPrograms.find((p) => p.id === programId);
    if (!program) return;

    const requirementId = program.requirements[0].id;

    const updated = ReadinessService.updateChecklistItem(
      profileId,
      requirementId,
      programId,
      "completed",
      "All done!"
    );

    expect(updated).toBeDefined();
    expect(updated?.status).toBe("completed");
    expect(updated?.notes).toBe("All done!");
  });

  it("should generate a timeline", () => {
    const profileId = mockProfiles[0].id;
    const programId = mockPrograms[0].id;

    const timeline = ReadinessService.getTimeline(profileId, programId);
    expect(timeline).toBeDefined();
    expect(Array.isArray(timeline)).toBe(true);
  });
});
