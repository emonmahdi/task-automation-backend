import { Schema, model, Document, Types } from "mongoose";

export type TaskStatus = "pending" | "in_progress" | "done";
export type Priority = "low" | "medium" | "high";

export interface ITask extends Document {
  title: string;
  description?: string;
  dueDate?: Date | null;
  assignee?: Types.ObjectId | null;
  status: TaskStatus;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema = new Schema<ITask>({
  title: { type: String, required: true },
  description: String,
  dueDate: Date,
  assignee: { type: Schema.Types.ObjectId, ref: "User" },
  status: { type: String, enum: ["pending", "in_progress", "done"], default: "pending" },
  priority: { type: String, enum: ["low", "medium", "high"], default: "low" }
}, { timestamps: true });

export const TaskModel = model<ITask>("Task", TaskSchema);
