import { Request, Response, NextFunction } from "express";
import { TaskService } from "./task.service";

const taskService = new TaskService();

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = req.body;
    const task = await taskService.create(payload);
    res.status(201).json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const payload = req.body;
    const task = await taskService.update(id, payload);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

export const listTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await taskService.list();
    res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
};

export const getTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const t = await taskService.getById(req.params.id);
    if (!t) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, task: t });
  } catch (err) {
    next(err);
  }
};

export const stats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const s = await taskService.stats();
    res.json({ success: true, stats: s });
  } catch (err) {
    next(err);
  }
};
