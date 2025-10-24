import { handleError } from "@/helpers/handleError"
import { ActitivyReason, IActivityWithID } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Activity } from "@/models/Activity"
import { clerkClient } from "@clerk/nextjs/server"

export type CreateActivityServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function createActivityService(userID: string, activity: ActitivyReason, reportID?: string, postID?: string, lockUserID?: string) : Promise<CreateActivityServiceType>{
    try {
        await connectDB()

        let deletedUsername = ""

        if(activity === "deleted_acc") {
            const client = await clerkClient()
            const username = (await client.users.getUser(userID)).username
            if(username) {
                deletedUsername = username
            }
        }

        await Activity.create({ userID, activity, reportID, postID, lockUserID, deletedUsername })
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Create Activity",
            component: "createActivityService()",
            input: { userID, activity, reportID, postID},
            userID
        })
        return  { success: false, errMsg }
    }
}

export type GetActivitiesServiceType =
  | { success: true, activities: IActivityWithID[] }
  | { success: false, errMsg: string }

export async function getActivitiesService(limit: number, skip: number) : Promise<GetActivitiesServiceType> {
    try {
        await connectDB()
        const activitiesDB = await Activity.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean<IActivityWithID[]>()

        const activities: IActivityWithID[] = activitiesDB.map(x => ({
            ...x,
            _id: x._id.toString(),
        }))

        return { success: true, activities }

    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Get Activities",
            component: "getActivitiesService()",
            input: { limit, skip }, 
        })
        return { success: false, errMsg }
    }
}

export type DeleteOldActivitiesServiceType =
  | { success: true  }
  | { success: false, errMsg: string }

export async function deleteOldActivitiesService() : Promise<DeleteOldActivitiesServiceType> {
    try {
        await connectDB()
        const now = new Date()
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) // 7 dní
        await Activity.deleteMany({ createdAt: { $lt: sevenDaysAgo } })
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Delete Activities",
            component: "deleteOldActivitiesService()",
        })
        return { success: false, errMsg }
    }
}