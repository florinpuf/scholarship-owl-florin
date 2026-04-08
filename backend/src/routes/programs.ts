import { Router, Request, Response } from "express";
import { ProgramService } from "../services/index.js";

const router = Router();

// List programs with optional filters
router.get("/", (req: Request, res: Response) => {
  try {
    const { degreeType, search, skip, limit } = req.query;

    console.log("[Programs] Query params:", { degreeType, search, skip, limit });

    const result = ProgramService.listPrograms(
      {
        degreeType: degreeType as string | undefined,
        search: search as string | undefined,
      },
      {
        skip: skip ? parseInt(skip as string) : 0,
        limit: limit ? parseInt(limit as string) : 10,
      }
    );

    console.log("[Programs] Returning", result.programs.length, "programs");

    return res.json(result);
  } catch (error) {
    console.error("[Programs] Error:", error);
    return res.status(500).json({ error: "Failed to list programs" });
  }
});

// Get single program
router.get("/:id", (req: Request, res: Response) => {
  try {
    const program = ProgramService.getProgram(req.params.id);

    if (!program) {
      return res.status(404).json({ error: "Program not found" });
    }

    return res.json(program);
  } catch (error) {
    return res.status(500).json({ error: "Failed to get program" });
  }
});

export default router;
