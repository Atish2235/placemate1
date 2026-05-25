import { Router } from "express";
import { executeCode, runTestCases } from "../controllers/codeController.js";
import { requireAuth } from "../middleware/auth.js";

export const codeRoutes = Router();

codeRoutes.post("/execute", requireAuth, executeCode);
codeRoutes.post("/run-tests", requireAuth, runTestCases);
