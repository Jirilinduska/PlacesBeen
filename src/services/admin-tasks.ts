import { handleError } from "@/helpers/handleError"
import { ISubTask, ITask, TaskPriority, TaskState } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { AdminTask } from "@/models/AdminTask"
import { auth } from "@clerk/nextjs/server"

export type CreateAdminTaskServerType =
  | { success: true, createdTask: ITask }
  | { success: false, errMsg: string }

export async function createAdminTaskService(title: string, description: string, priority: TaskPriority) : Promise<CreateAdminTaskServerType> {
    try {
        const { userId } = await auth()
        await connectDB()

        const newTask = await AdminTask.create({
            title,
            description,
            createdBy: userId,
            priority
        })
        
        const createdTask = {
            ...newTask.toObject(),
            _id: newTask._id.toString(),
          }

        return { success: true, createdTask }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Create Admin Task",
            component: "createAdminTaskService()",
            input: {  }
        })
        return { success: false, errMsg }
    }
}

export type TogglePinnedAdminTaskServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function togglePinnedAdminTaskService(taskID: string) : Promise<TogglePinnedAdminTaskServiceType> {
    try {
        await connectDB()
        const task = await AdminTask.findById(taskID)
        if(!task) throw new Error("Task not found")
        task.pinned = !task.pinned
        await task.save()
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Toggle pinned admin task",
            component: "togglePinnedAdminTaskService()",
            input: { taskID }
        })
        return { success: false, errMsg }
    }
}

export type DeleteAdminTaskServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function deleteAdminTaskService(taskID: string) : Promise<DeleteAdminTaskServiceType> {
    try {
        await connectDB()
        const deleted = await AdminTask.findByIdAndDelete(taskID)
        if(!deleted) throw new Error("Task not found")
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Delete admin task",
            component: "deleteAdminTaskService()",
            input: { taskID }
        })
        return { success: false, errMsg }
    }
}

export type ChangeAdminTaskStateServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function changeAdminTaskStateService(taskID: string, newState: TaskState) : Promise<ChangeAdminTaskStateServiceType> {
    try {
        const { userId } = await auth()
        await connectDB()
        const task = await AdminTask.findById(taskID)
        if(!task) throw new Error("Task not found")
        task.state = newState

        if(newState === "IN_PROGRESS") {
            task.startedAt = new Date()
            task.startedBy = userId
        }

        if(newState === "DONE") {
            task.finishedAt = new Date()
            task.finishedBy = userId
        }

        if(newState === "CANCELED") {
            task.canceledAt = new Date()
            task.canceledBy = userId
        }

        await task.save()
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Change admin task state",
            component: "changeAdminTaskStateService()",
            input: { taskID, newState }
        })
        return { success: false, errMsg }
    }
}

export type CreateSubTaskServiceType =
  | { success: true, createdTask: ISubTask }
  | { success: false, errMsg: string }

export async function createSubTaskService(taskID: string, newSubTask: ISubTask) : Promise<CreateSubTaskServiceType> {
    try {
        await connectDB()
        const task = await AdminTask.findById(taskID)
        if(!task) throw new Error("Task not found")
        if (!newSubTask.title) throw new Error("Please enter title")
        task.subtasks.push(newSubTask)
        await task.save()
        const createdTaskDB = task.subtasks[task.subtasks.length - 1]
        const createdTask = {
            ...createdTaskDB.toObject(),
            _id: createdTaskDB._id.toString(),
        }
        return { success: true, createdTask }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Create new sub task",
            component: "createSubTaskService()",
            input: { taskID, newSubTask }
        })
        return { success: false, errMsg }
    }
}

export type CheckSubTaskServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function checkSubTaskService(taskID: string, subTaskID: string) : Promise<CheckSubTaskServiceType> {
    try {
        await connectDB()
        const task = await AdminTask.findById(taskID)
        if(!task) throw new Error("Task not found")
        const subTask = task.subtasks.find((x: ISubTask) => x._id?.toString() === subTaskID)
        if(!subTask) throw new Error("Subtask not found")
        subTask.done = !subTask.done
        await task.save()
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Check admin sub task",
            component: "CheckSubTaskServiceType()",
            input: { taskID, subTaskID }
        })
        return { success: false, errMsg }
    }
}