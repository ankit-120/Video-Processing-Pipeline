import { Router } from "express";
import { upload } from "../middlewares/multer";

export const router = Router();

router.post("/upload-file", upload.single("video"));
