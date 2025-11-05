"use server"

import { isAdminHelper } from "@/helpers/isAdmin"
import { AchievementID, ActitivyReason, IPost, ISubTask, IUserRoles, MapIDType, NotifType, ReportReason, ResolveReport, TaskPriority, TaskState } from "@/interfaces/interfaces"
import { CreateAchievementServiceType, MarkAchievementAsSeenServiceType, createAchievementService, markAchievementAsSeenService } from "@/services/achievements"
import { CreateActivityServiceType, DeleteOldActivitiesServiceType, GetActivitiesServiceType, createActivityService, deleteOldActivitiesService, getActivitiesService } from "@/services/activities"
import { ChangeAdminTaskStateServiceType, CheckSubTaskServiceType, CreateAdminTaskServerType, CreateSubTaskServiceType, DeleteAdminTaskServiceType, TogglePinnedAdminTaskServiceType, changeAdminTaskStateService, checkSubTaskService, createAdminTaskService, createSubTaskService, deleteAdminTaskService, togglePinnedAdminTaskService } from "@/services/admin-tasks"
import { GetAppDashobardDataServiceType, getAppDashobardDataService } from "@/services/app-dashboard"
import { DeletePostByAdminServiceType, DeletePostImageAdminServiceType, DeleteUnusedImagesServiceType, GetAdminAppSettingsServiceType, GetProfileBackgroundsServiceType, RemoveAdminProfileBgImageServiceType, ScanUnusedImagesServiceType, UploadAdminProfileBgImageServiceType, deletePostByAdminService, deletePostImageByAdminService, deleteUnusedImagesService, getAdminAppSettingsService, getProfileBackgroundsService, removeAdminProfileBgImageService, scanUnusedImagesService, uploadAdminProfileBgImageService } from "@/services/app-settings"
import { ChangeImageClerkServiceType, ChangeUsernameClerkServiceType, CreateUserByAdminServiceType, DeleteUserImgServiceType, GetClerkUsersServiceType, GetUserFromClerkServiceType, GetUserNameFromClerkServiceType, SearchUsersFromClerkServiceType, SetMapIDServiceType, SetUserLockServiceType, SetUserRoleServiceType, changeImageClerkService, changeUsernameClerkService, createUserByAdminService, deleteUserImgService, getClerkUsersService, getUserFromClerkService, getUsernameFromClerkService, searchUsersFromClerkService, setMapIDService, setUserLockService, setUserRoleService } from "@/services/clerk"
import { DeleteImageFromCloudinaryServiceType, deleteImageFromCloudinaryService } from "@/services/cloudinary"
import { DeleteSolvedErrorsServiceType, GetErrLogsServiceType, MarkErrLogAsSolvedServiceType, deleteSolvedErrorsService, getErrLogsService, logErrorService, markErrLogAsSolvedService } from "@/services/error-logs"
import { CreateGlobalNotifServiceType, CreateNotificationServiceType, CreateWelcomeNotifServiceType, DeleteNotifServiceType, GetNotificationsServiceType, MarkNotifAsSeenServiceType, SendGlobalNotifServiceType, createGlobalNotifService, createNotificationService, createWelcomeNotifService, deleteNotifService, getNotificationsService, markNotifAsSeenService, sendGlobalNotifService } from "@/services/notifications"
import { DeletePostServiceType, ToggleSavePostByUserServiceType, UpdatePostServiceType, deletePostService, toggleSavePostByUserService, updatePostService } from "@/services/posts"
import { CreateReportServiceType, DeleteSolvedReportsServiceType, GetReportsServiceType, ResolveReportServiceType, createReportService, deleteSolvedReportsService, getReportsService, resolveReportService } from "@/services/reports"
import { CompleteProfileSignUpServiceType, DeleteUserForoverServiceType, GetLastTimeActiveServiceType, GetUserFromMongoServiceType, UpdateProfileBgServiceType, completeProfileSignUpService, deleteUserForoverService, getLastTimeActiveService, getUserFromMongoService, updateLastTimeActiveService, updateProfileBgService } from "@/services/users"

// TODO - test action
// export async function justTestAction() {
//     try {
//       await connectDB()
//       await Post.updateMany({}, { $set: { placID: ""} })
//       await UserMongo.updateMany({}, { $set: { geogeoapifyPlaceIDs: [] } })
//       console.log("✅ Updated all posts: removed 'stars' and added 'savedBy'")
//     } catch (error) {
//       console.error("❌ Error while updating posts:", error)
//     }
// }

// ========== CLERK ==========
export async function getUserFromClerk(userID: string) : Promise<GetUserFromClerkServiceType> {
    return getUserFromClerkService(userID)
}
  
export async function getUsernameFromClerk(userID: string) : Promise<GetUserNameFromClerkServiceType>{
    return getUsernameFromClerkService(userID)
}

export async function changeUsernameClerk(userId: string, newUsername: string) : Promise<ChangeUsernameClerkServiceType> {
    return changeUsernameClerkService(userId, newUsername)
}

export async function changeImageClerk(formData: FormData) : Promise<ChangeImageClerkServiceType> {
    return changeImageClerkService(formData)
}

export async function setUserRole(role: IUserRoles, userId: string) : Promise<SetUserRoleServiceType>{
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return setUserRoleService(role, userId)
}

export async function setUserLock(userId: string) : Promise<SetUserLockServiceType>{
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return setUserLockService(userId)
}

export async function getClerkUsers(skip: number) : Promise<GetClerkUsersServiceType>{
    const { errorMsg, isAdmin } = await isAdminHelper(true) // SUB ADMIN
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return getClerkUsersService(skip)
}

export async function setMapID(mapID: MapIDType) : Promise<SetMapIDServiceType>{
    updateLastTimeActiveService()
    return setMapIDService(mapID)
}

export async function searchUsersFromClerk(value: string, excludeCurrentUser?: boolean, excludeUsers?: string[]) : Promise<SearchUsersFromClerkServiceType>{
    return await searchUsersFromClerkService(value, excludeCurrentUser, excludeUsers)
}

export async function createUserByAdmin(username: string, emailAddress: string, password: string, canBeDeleted: boolean, firstName?: string, lastName?: string) : Promise<CreateUserByAdminServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper(true) // SUB ADMIN
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    return createUserByAdminService(username, emailAddress, password, canBeDeleted, firstName, lastName)
}

// ========== CLOUDINARY ==========
export async function deleteImageFromCloudinary(imgPublicUrl: string) : Promise<DeleteImageFromCloudinaryServiceType> {
    return deleteImageFromCloudinaryService(imgPublicUrl)
}

// ========== USERS ==========
export async function deleteProfileImg(userIdToDelete: string) : Promise<DeleteUserImgServiceType> {
    updateLastTimeActiveService()
    return deleteUserImgService(userIdToDelete)
}

export async function deleteUserForever(userIdToDelete: string) : Promise<DeleteUserForoverServiceType> {
    updateLastTimeActiveService()
    return deleteUserForoverService(userIdToDelete)
}

export async function completeProfileSignUp(userID: string, username: string) : Promise<CompleteProfileSignUpServiceType> {
    return completeProfileSignUpService(userID, username)
}

export async function getLastTimeActive(userID: string) : Promise<GetLastTimeActiveServiceType> {
    return getLastTimeActiveService(userID)
}

// ========== USERS MONGO_DB ==========
export async function getUserFromMongo(userID: string) : Promise<GetUserFromMongoServiceType> {
    return getUserFromMongoService(userID)
}

export async function updateProfileBg(userID: string, imgUrl: string) : Promise<UpdateProfileBgServiceType> {
    updateLastTimeActiveService()
    return updateProfileBgService(userID, imgUrl)
}

// ========== POSTS ==========
export async function UpdatePost(newPost: IPost) : Promise<UpdatePostServiceType> {
    updateLastTimeActiveService()
    return updatePostService(newPost)
}

export async function deletePost(postID: string) : Promise<DeletePostServiceType> {
    updateLastTimeActiveService()
    return deletePostService(postID)
}

export async function toggleSavePostByUser(postID: string) : Promise<ToggleSavePostByUserServiceType> {
    updateLastTimeActiveService()
    return toggleSavePostByUserService(postID)
}

// ========== REPORTS ==========
export async function createReport(postID: string, reason: ReportReason, comment: string) : Promise<CreateReportServiceType> {
    updateLastTimeActiveService()
    return createReportService(postID, reason, comment)
}

export async function getReports(limit: number, skip: number) : Promise<GetReportsServiceType> {
    updateLastTimeActiveService()
    return getReportsService(limit, skip)
}

export async function deleteSolvedReports() : Promise<DeleteSolvedReportsServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await deleteSolvedReportsService()
}

// ========== ACTIVITIES ==========
export async function createActivity(userID: string, activity: ActitivyReason, reportID?: string, postID?: string) : Promise<CreateActivityServiceType> {
    updateLastTimeActiveService()
    return createActivityService(userID, activity, reportID, postID)
}

export async function getActivities(limit: number, skip: number): Promise<GetActivitiesServiceType>  {
    updateLastTimeActiveService()
    return getActivitiesService(limit, skip)
}

export async function deleteOldActivities(): Promise<DeleteOldActivitiesServiceType>  {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return deleteOldActivitiesService()
}

// ========== APP SETTINGS x ADMIN STUFF ==========
export async function getAdminAppSettings() : Promise<GetAdminAppSettingsServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await getAdminAppSettingsService()
}

export async function uploadAdminProfileBgImage(base64data: string) : Promise<UploadAdminProfileBgImageServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await uploadAdminProfileBgImageService(base64data)
}

export async function removeAdminProfileBgImage(imgUrl: string) : Promise<RemoveAdminProfileBgImageServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await removeAdminProfileBgImageService(imgUrl)
}

export async function getProfileBackgrounds() : Promise<GetProfileBackgroundsServiceType> {
    updateLastTimeActiveService()
    return await getProfileBackgroundsService()
}

export async function resolveReport(reportID: string, resolved: ResolveReport, solvedComment: string) : Promise<ResolveReportServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await resolveReportService(reportID, resolved, solvedComment)
}

export async function deleteUserImgByAdmin(userIdToDelete: string) : Promise<DeleteUserImgServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await deleteUserImgService(userIdToDelete)
}

export async function deleteUserByAdmin(userIdToDelete: string) : Promise<DeleteUserForoverServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await deleteUserForoverService(userIdToDelete)
}

export async function deletePostByAdmin(postID: string) : Promise<DeletePostByAdminServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await deletePostByAdminService(postID)
}

export async function deletePostImageByAdmin(imgUrl: string, postID: string) : Promise<DeletePostImageAdminServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await deletePostImageByAdminService(imgUrl, postID)
}

export async function scanUnusedImages() : Promise<ScanUnusedImagesServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper(true) // SUBADMIN
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await scanUnusedImagesService()
}

export async function deleteUnusedImages(imgArr: string[]) : Promise<DeleteUnusedImagesServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper(true) // SUBADMIN
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await deleteUnusedImagesService(imgArr)
}

export async function getAppDashobardData() : Promise<GetAppDashobardDataServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper(true) // SUBADMIN
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await getAppDashobardDataService()
}



// ========== ADMIN TASKS ==========
export async function createAdminTask(title: string, description: string, priority: TaskPriority) : Promise<CreateAdminTaskServerType> {
    const { errorMsg, isAdmin } = await isAdminHelper() 
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await createAdminTaskService(title, description, priority)
}

export async function togglePinnedAdminTask(taskID: string) : Promise<TogglePinnedAdminTaskServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await togglePinnedAdminTaskService(taskID)
}

export async function deleteAdminTask(taskID: string) : Promise<DeleteAdminTaskServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await deleteAdminTaskService(taskID)
}

export async function changeAdminTaskState(taskID: string, newState: TaskState) : Promise<ChangeAdminTaskStateServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await changeAdminTaskStateService(taskID, newState)
}

export async function createSubTask(taskID: string, newSubTask: ISubTask) : Promise<CreateSubTaskServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await createSubTaskService(taskID, newSubTask)
}

export async function checkSubTask(taskID: string, subTaskID: string) : Promise<CheckSubTaskServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await checkSubTaskService(taskID, subTaskID)
}




// ========== ERRORS ==========
export async function logError(...args: Parameters<typeof logErrorService>) {
    await logErrorService(...args)
}

export async function getErrorLogs(limit: number, skip: number) : Promise<GetErrLogsServiceType> {
    updateLastTimeActiveService()
    return await getErrLogsService(limit, skip)
}

export async function markErrLogAsSolved(errLogID: string) : Promise<MarkErrLogAsSolvedServiceType> {
    updateLastTimeActiveService()
    return await markErrLogAsSolvedService(errLogID)
}

export async function deleteSolvedErrors() : Promise<DeleteSolvedErrorsServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper()
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await deleteSolvedErrorsService()
}


// ========== NOTIFICATIONS ==========
export async function getNotifications() : Promise<GetNotificationsServiceType> {
    return await getNotificationsService()
}

export async function createNotification(userIDTo: string, notifType: NotifType, isAppNotification?: boolean, userIDFrom?: string, postID?: string, achievementID?: AchievementID, reactionType?: string) : Promise<CreateNotificationServiceType> {
    return await createNotificationService(userIDTo, notifType, isAppNotification, userIDFrom, postID, achievementID, reactionType)
}

export async function createGlobalNotif(message: string, title: string) : Promise<CreateGlobalNotifServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper(true) // SUB ADMIN
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await createGlobalNotifService(message, title)
}

export async function sendGlobalNotif(globalNotifID: string, usersTo: string[]) : Promise<SendGlobalNotifServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper(true) // SUB ADMIN
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await sendGlobalNotifService(globalNotifID, usersTo)
}

export async function markNotifAsSeen(notifID: string) : Promise<MarkNotifAsSeenServiceType> {
    return await markNotifAsSeenService(notifID)
}

export async function deleteNotification(notifID: string | null, userID: string | null) : Promise<DeleteNotifServiceType> {
    updateLastTimeActiveService()
    return await deleteNotifService(notifID, userID)
}

export async function deleteGlobalNotif(notifID: string) : Promise<DeleteNotifServiceType> {
    const { errorMsg, isAdmin } = await isAdminHelper(true) // SUB ADMIN
    if(!isAdmin) return { success: false, errMsg: errorMsg! }
    updateLastTimeActiveService()
    return await deleteNotifService(notifID, null, true)
}

export async function createWelcomeNotif(userID: string) : Promise<CreateWelcomeNotifServiceType> {
    return await createWelcomeNotifService(userID)
}


// ========== ACHIEVEMENTS ==========
export async function createAchievement() : Promise<CreateAchievementServiceType> {
    updateLastTimeActiveService()
    return await createAchievementService()
}

export async function markAchievementAsSeen(achievementCode: AchievementID) : Promise<MarkAchievementAsSeenServiceType> {
    return await markAchievementAsSeenService(achievementCode)
}