import { handleError } from "@/helpers/handleError"
import { AppDashboardData, IActivityWithID } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Activity } from "@/models/Activity"
import { ErrorLog } from "@/models/ErrorLog"
import { Post } from "@/models/Post"
import { Report } from "@/models/Report"
import { clerkClient } from "@clerk/nextjs/server"
import { getCloudinaryFolderStatsService } from "./cloudinary"
import cloudinary from "@/lib/cloudinary"
import mongoose from "mongoose"

export type GetAppDashobardDataServiceType =
  | { success: true, data: AppDashboardData }
  | { success: false, errMsg: string }

export async function getAppDashobardDataService() : Promise<GetAppDashobardDataServiceType> {
    try {
        await connectDB()
        const client = await clerkClient()

        const db = mongoose.connection.db!
        const mongoStats = await db.stats()

        const usersCount = await client.users.getCount()
        const postsCount = (await Post.find()).length
        const unresolvedReportsCount = (await Report.find({ isSolved: false })).length
        const unsolvedErrorsCount = (await ErrorLog.find({ isSolved: false })).length
        const activities = await Activity.find().lean<IActivityWithID[]>().limit(3).sort({ createdAt: -1 })
        const activitiesPlain = activities.map(x => ({
          ...x,
          _id: x._id.toString(),
        }))

        const usage = await cloudinary.api.usage()
        const storageUsage = usage?.storage?.usage ?? 0
        const storageLimit = usage?.storage?.limit ?? 1_000_000_000_000
        const usedGB = (storageUsage / 1024 / 1024 / 1024).toFixed(2)
        const limitGB = (storageLimit / 1024 / 1024 / 1024).toFixed(2)
        const usedPercent = storageLimit > 0 ? ((storageUsage / storageLimit) * 100).toFixed(1) : "0.0"

        const dashboardData: AppDashboardData = {
            activities: activitiesPlain,
            postsCount,
            unresolvedReportsCount,
            unsolvedErrorsCount,
            usersCount,
            cloudinaryImagesCount: 0,
            cloudinaryUsedGB: usedGB,
            cloudinarLimitGB: limitGB,
            cloudinaryUsedPercent: usedPercent,
            mongoStatus: mongoStats.ok === 1,
            mongoPercentUsed: mongoStats.storageSize > 0 ? ((mongoStats.dataSize / mongoStats.storageSize) * 100).toFixed(1) : '0.0',
            mongoCollectionsCount: mongoStats.collections,
            mongoDocumentsCount: mongoStats.objects
        }

        const resultCloudinary = await getCloudinaryFolderStatsService()
        if(resultCloudinary.success) {
            dashboardData.cloudinaryImagesCount = resultCloudinary.data.totalCount
        } else {
            throw new Error(resultCloudinary.errMsg)
        }

        return { success: true, data: dashboardData }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Get app dashboard data",
            component: "getAppDashobardDataService()"
        })
        return { success: false, errMsg }
    }
}