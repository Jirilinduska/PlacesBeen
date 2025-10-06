
import { INewTask } from "@/interfaces/interfaces"
import { Schema, model, models } from "mongoose"

const AdminTaskSChema = new Schema<INewTask>({
    title: { type: String, required: true },
    createdBy: { type: String, required: true },
    description: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now },
    startedAt: { type: Date, required: false },
    startedBy: { type: String, required: false },
    finishedAt: { type: Date, required: false },
    finishedBy: { type: String, required: false },
    canceledAt: { type: Date, required: false },
    canceledBy: { type: String, required: false },
    state: {
        type: String,
        enum: ["TODO", "IN_PROGRESS", "DONE", "CANCELED"],
        required: true,
        default: "TODO" 
    },
    priority: {
        type: String,
        enum: ["LOW", "MEDIUM", "HIGH"],
        required: true,
        default: "LOW" 
    },
    pinned: { type: Boolean, default: false },
    subtasks: {
        type: [
          {
            title: { type: String, required: true },
            done: { type: Boolean, default: false },
          },
        ],
        default: [], 
      },
})

export const AdminTask = models.AdminTask || model<INewTask>("AdminTask", AdminTaskSChema)