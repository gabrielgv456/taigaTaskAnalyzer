import { Router } from "express";
import analyzeTask from "./analyzeTask";

const router = Router();

router.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

router.use(analyzeTask);

export default router;
