import { Router, Request, Response } from "express";
import { ReadinessService, ProfileService, ProgramService } from "../services/index.js";
import { mockChecklistItems } from "../data/mockData.js";

const router = Router();

// Create checklist for a profile and program
router.post("/", (req: Request, res: Response) => {
  try {
    const { profileId, programId } = req.body;

    if (!profileId || !programId) {
      return res.status(400).json({
        error: "Missing required fields: profileId, programId",
      });
    }

    // Verify profile and program exist
    const profile = ProfileService.getProfile(profileId);
    const program = ProgramService.getProgram(programId);

    if (!profile || !program) {
      return res.status(404).json({
        error: "Profile or program not found",
      });
    }

    const checklistItems = ReadinessService.createChecklist(profileId, programId);

    return res.status(201).json({
      profileId,
      programId,
      items: checklistItems,
      message: "Checklist created successfully",
    });
  } catch (error) {
    return res.status(500).json({ error: "Failed to create checklist" });
  }
});

// Get readiness for a profile and program
router.get("/:profileId/:programId/readiness", (req: Request, res: Response) => {
  try {
    const { profileId, programId } = req.params;

    const readiness = ReadinessService.getReadiness(profileId, programId);

    if (!readiness) {
      return res.status(404).json({
        error: "Profile or program not found",
      });
    }

    return res.json(readiness);
  } catch (error) {
    return res.status(500).json({ error: "Failed to get readiness" });
  }
});

// Get timeline for a profile and program
router.get("/:profileId/:programId/timeline", (req: Request, res: Response) => {
  try {
    const { profileId, programId } = req.params;

    const timeline = ReadinessService.getTimeline(profileId, programId);

    return res.json({
      profileId,
      programId,
      events: timeline,
    });
  } catch (error) {
    return res.status(500).json({ error: "Failed to get timeline" });
  }
});

// Get all checklist items for a profile and program
router.get("/:profileId/:programId/items", (req: Request, res: Response) => {
  try {
    const { profileId, programId } = req.params;

    const items = mockChecklistItems.filter(
      (item: any) => item.profileId === profileId && item.programId === programId
    );

    return res.json({
      profileId,
      programId,
      items,
    });
  } catch (error) {
    return res.status(500).json({ error: "Failed to get checklist items" });
  }
});

// Update checklist item
router.put("/:profileId/:programId/items/:requirementId", (req: Request, res: Response) => {
  try {
    const { profileId, programId, requirementId } = req.params;
    const { status, notes } = req.body;

    if (!status) {
      return res.status(400).json({
        error: "Missing required field: status",
      });
    }

    const validStatuses = ["pending", "in-progress", "completed"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        error: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
      });
    }

    const updatedItem = ReadinessService.updateChecklistItem(
      profileId,
      requirementId,
      programId,
      status,
      notes || ""
    );

    if (!updatedItem) {
      return res.status(404).json({
        error: "Checklist item not found",
      });
    }

    return res.json(updatedItem);
  } catch (error) {
    return res.status(500).json({ error: "Failed to update checklist item" });
  }
});

export default router;
