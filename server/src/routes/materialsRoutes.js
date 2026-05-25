import { Router } from "express";
import { getMaterials, postMaterial, removeMaterial } from "../controllers/materialsController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { uploadMaterialFile } from "../middleware/materialUpload.js";

export const materialsRoutes = Router();

materialsRoutes.get("/", requireAuth, getMaterials);
materialsRoutes.post(
  "/",
  requireAuth,
  requireRole("admin"),
  (req, res, next) => {
    uploadMaterialFile(req, res, (err) => {
      if (err) {
        return res.status(400).json({ error: err.message || "File upload failed" });
      }
      return next();
    });
  },
  postMaterial,
);
materialsRoutes.delete("/:id", requireAuth, requireRole("admin"), removeMaterial);
