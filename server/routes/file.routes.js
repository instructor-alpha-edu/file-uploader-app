import { Router } from "express";
import FileController from "../controllers/file.controller.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router();

router.get("/", FileController.getAll);
router.post("/", upload.single("test-file"), FileController.create);

export default router;
