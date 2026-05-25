import fs from "fs";
import path from "path";
import { z } from "zod";
import { createMaterial, deleteMaterial, findMaterialById, listMaterials } from "../models/materialModel.js";
import { materialsUploadDir } from "../middleware/materialUpload.js";

const createMaterialSchema = z
  .object({
    title: z.string().min(1),
    company: z.string().min(1),
    type: z.enum(["pdf", "video", "article"]),
    url: z.string().optional(),
    description: z.string().optional(),
  })
  .refine((data) => Boolean(data.url?.trim()), {
    message: "Provide a resource URL or upload a file",
    path: ["url"],
  });

function uploadedFileUrl(filename) {
  return `/uploads/materials/${filename}`;
}

function removeStoredFile(url) {
  if (!url?.startsWith("/uploads/materials/")) return;
  const filename = path.basename(url);
  const filePath = path.join(materialsUploadDir, filename);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

export async function getMaterials(req, res, next) {
  try {
    const materials = await listMaterials();
    res.json({ materials });
  } catch (err) {
    next(err);
  }
}

export async function postMaterial(req, res, next) {
  try {
    let resourceUrl = (req.body.url || "").trim();

    if (req.file) {
      resourceUrl = uploadedFileUrl(req.file.filename);
    }

    const body = createMaterialSchema.parse({
      title: req.body.title,
      company: req.body.company,
      type: req.body.type,
      url: resourceUrl,
      description: req.body.description,
    });

    const id = await createMaterial(body);
    res.status(201).json({ id });
  } catch (err) {
    if (req.file) {
      removeStoredFile(uploadedFileUrl(req.file.filename));
    }
    next(err);
  }
}

export async function removeMaterial(req, res, next) {
  try {
    const id = req.params.id;
    const material = await findMaterialById(id);
    if (material?.url) {
      removeStoredFile(material.url);
    }
    await deleteMaterial(id);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}
