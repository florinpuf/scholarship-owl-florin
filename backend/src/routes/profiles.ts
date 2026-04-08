import { Router, Request, Response } from "express";
import { ProfileService } from "../services/index.js";

const router = Router();

// Create profile
router.post("/", (req: Request, res: Response) => {
  try {
    const { name, email, educationLevel, gpa, testScores, targetTerm } =
      req.body;

    // Validation
    if (!name || !email || !educationLevel || gpa === undefined) {
      return res.status(400).json({
        error:
          "Missing required fields: name, email, educationLevel, gpa, targetTerm",
      });
    }

    if (typeof gpa !== "number" || gpa < 0 || gpa > 4.0) {
      return res.status(400).json({ error: "GPA must be between 0 and 4.0" });
    }

    if (!Array.isArray(testScores)) {
      return res.status(400).json({ error: "testScores must be an array" });
    }

    const profile = ProfileService.createProfile({
      name,
      email,
      educationLevel,
      gpa,
      testScores: testScores || [],
      targetTerm: targetTerm || "Not specified",
    });

    return res.status(201).json(profile);
  } catch (error) {
    return res.status(500).json({ error: "Failed to create profile" });
  }
});

// Get profile
router.get("/:id", (req: Request, res: Response) => {
  try {
    const profile = ProfileService.getProfile(req.params.id);

    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }

    return res.json(profile);
  } catch (error) {
    return res.status(500).json({ error: "Failed to get profile" });
  }
});

// Update profile
router.put("/:id", (req: Request, res: Response) => {
  try {
    const { name, email, educationLevel, gpa, testScores, targetTerm } =
      req.body;

    if (gpa !== undefined && (typeof gpa !== "number" || gpa < 0 || gpa > 4.0)) {
      return res.status(400).json({ error: "GPA must be between 0 and 4.0" });
    }

    const profile = ProfileService.updateProfile(req.params.id, {
      name,
      email,
      educationLevel,
      gpa,
      testScores,
      targetTerm,
    });

    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }

    return res.json(profile);
  } catch (error) {
    return res.status(500).json({ error: "Failed to update profile" });
  }
});

// List all profiles
router.get("/", (_req: Request, res: Response) => {
  try {
    const profiles = ProfileService.listProfiles();
    return res.json(profiles);
  } catch (error) {
    return res.status(500).json({ error: "Failed to list profiles" });
  }
});

export default router;
