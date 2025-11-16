import { TaskModel, ITask, Priority } from "./task.model";

export class TaskService {
  calculatePriority(dueDate?: Date | null): Priority {
    if (!dueDate) return "low";
    const diff = (dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24); // days
    if (diff < 1) return "high";
    if (diff <= 3) return "medium";
    return "low";
  }

  async create(payload: Partial<ITask>) {
    const priority = this.calculatePriority(payload.dueDate ? new Date(payload.dueDate) : null);
    const p = { ...payload, priority };
    const task = await TaskModel.create(p);
    return task;
  }

  async update(id: string, payload: Partial<ITask>) {
    if (payload.dueDate) {
      (payload as any).priority = this.calculatePriority(new Date(payload.dueDate));
    }
    const task = await TaskModel.findByIdAndUpdate(id, payload, { new: true });
    return task;
  }

  async list() {
    return TaskModel.find().populate("assignee", "name email").sort({ createdAt: -1 }).lean();
  }

  async getById(id: string) {
    return TaskModel.findById(id).populate("assignee", "name email");
  }

  async stats() {
    const total = await TaskModel.countDocuments();
    const pending = await TaskModel.countDocuments({ status: "pending" });
    const done = await TaskModel.countDocuments({ status: "done" });
    const high = await TaskModel.countDocuments({ priority: "high" });
    return { total, pending, done, high };
  }
}
