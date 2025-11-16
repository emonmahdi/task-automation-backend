import { Router } from "express";
import { listTasks, createTask, updateTask, getTask, stats } from "./task.controller";

const router = Router();

router.get("/", listTasks);
router.get("/stats", stats);
router.get("/:id", getTask);
router.post("/", createTask);
router.put("/:id", updateTask);

export default router;
