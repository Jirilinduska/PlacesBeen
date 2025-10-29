import { getUserFromClerk } from "@/app/actions"
import { handleError } from "@/helpers/handleError"
import { AchievementID, INotification, INotificationWithUserData, NotifType } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { GlobalNotification } from "@/models/GobalNotification"
import { Notification } from "@/models/Notification"
import { auth, clerkClient } from "@clerk/nextjs/server"

export type GetNotificationsServiceType =
  | { success: true, notifications: INotificationWithUserData[], unseen: number }
  | { success: false, errMsg: string }


export async function getNotificationsService() : Promise<GetNotificationsServiceType> {

    const { userId } = await auth()

    try {
        await connectDB()
        const notifsDB = await Notification.find({ userIDTo: userId })
            .sort({ createdAt: -1 })
            .lean<INotification[]>()

        const notifs = notifsDB.map(x => ({
            ...x,
            _id: x._id?.toString()
        }))

        const enriched = await Promise.all(

            notifs.map(async (notif) => {
              if (!notif.userIDFrom) {
                return {
                  ...notif,
                  userFrom: {
                    username: "PlacesBeen",
                    imageUrl: "/images/earth_logo.png",
                  },
                }
              }
      
              const result = await getUserFromClerk(notif.userIDFrom)
              if (result.success) {
                return {
                  ...notif,
                  userFrom: {
                    username: result.username,
                    imageUrl: result.imageUrl,
                  },
                };
              }

              return {
                ...notif,
                userFrom: {
                  username: "Unknown user",
                  imageUrl: "/images/default_avatar.png",
                },
              };
            })
          );

        const unseen = notifsDB.filter(x => !x.seen).length

        return { success: true, notifications: enriched, unseen }

    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Get notifications",        
            component: "getNotificationsService()",
        })
        return { success: false, errMsg }
    }
}

export type CreateNotificationServiceType =
  | { success: true }
  | { success: false, errMsg: string }


export async function createNotificationService(userIDTo: string, notifType: NotifType, isAppNotification?: boolean, userIDFrom?: string, postID?: string, achievementID?: AchievementID, reactionType?: string) : Promise<CreateNotificationServiceType> {
    try {
        await connectDB()

        await Notification.create({
            seen: false,
            userIDTo,
            notifType,
            isAppNotification,
            userIDFrom,
            createdAt: new Date(),
            postID,
            achievementID,
            reactionType
        })

        return { success: true }

    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Create notification",        
            component: "createNotificationService()",
            input: { userIDTo, notifType, isAppNotification, userIDFrom }
        })
        return { success: false, errMsg }
    }
}

export type MarkNotifAsSeenServiceType =
  | { success: true }
  | { success: false, errMsg: string }


export async function markNotifAsSeenService(notifID: string) : Promise<MarkNotifAsSeenServiceType> {

    try {
        await connectDB()
        const notif = await Notification.findById(notifID)
        if(!notif) {
            throw new Error("Notification not found")
        }

        notif.seen = true
        await notif.save()
        return { success: true }

    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Mark notification as seen",        
            component: "markNotifAsSeenService()",
            input: { notifID }
        })
        return { success: false, errMsg }
    }
}

export type DeleteNotifServiceType =
  | { success: true }
  | { success: false, errMsg: string }


export async function deleteNotifService(notifID: string | null, userID: string | null, isGlobalNotif?: boolean) : Promise<DeleteNotifServiceType> {

    try {
        await connectDB()

        if(isGlobalNotif && notifID) {
            await GlobalNotification.findByIdAndDelete(notifID)
        }

        if(notifID && !isGlobalNotif) {
            await Notification.findByIdAndDelete(notifID)
        }

        if(userID) {
            await Notification.deleteMany({ userIDTo: userID })
            await Notification.deleteMany({ userIDFrom: userID })
        }
        
        return { success: true }

    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Delete notification/s",        
            component: "deleteNotifServiceType()",
            input: { notifID, userID }
        })
        return { success: false, errMsg }
    }
}


export type CreateGlobalNotifServiceType =
  | { success: true }
  | { success: false, errMsg: string }


export async function createGlobalNotifService(message: string, title: string) : Promise<CreateGlobalNotifServiceType> {

    if(!message) return { success: false, errMsg: "Please enter message" }
    if(!title) return { success: false, errMsg: "Please enter title" }

    try {
        const { userId } = await auth()
        await connectDB()
        await GlobalNotification.create({ title, message, createdBy: userId, beenSent: false, createdAt: new Date() })        
        return { success: true }
    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Create global notification",        
            component: "createGlobalNotifService()",
            input: { message }
        })
        return { success: false, errMsg }
    }
}

export type SendGlobalNotifServiceType =
  | { success: true }
  | { success: false, errMsg: string }


export async function sendGlobalNotifService(globalNotifID: string, usersTo: string[]) : Promise<SendGlobalNotifServiceType> {
    try {
        console.log(globalNotifID)
        const client = await clerkClient()
        await connectDB()
        const notif = await GlobalNotification.findById(globalNotifID)
        if(!notif) throw new Error("Global notification not found")
        
        // poslat všem 
        if(usersTo.length === 0) {
            const users = (await client.users.getUserList()).data
            const notifications = users.map(u => ({
                seen: false,
                userIDTo: u.id,
                notifType: "global",
                isAppNotification: true,
                userIDFrom: "",
                isGlobal: true,
                globalMessage: notif.message,
                globalTitle: notif.title,
                createdAt: new Date(),
            }))
            await Notification.insertMany(notifications)
            notif.beenSent = true
            await notif.save()
            return { success: true }
        }

        // poslat pouze daným uživatelům
        for(const x of usersTo) {
            const userClerk = await client.users.getUser(x)
            await Notification.create({
                seen: false,
                userIDTo: userClerk.id,
                notifType: "global",
                isAppNotification: true,
                userIDFrom: "",
                isGlobal: true,
                globalMessage: notif.message,
                globalTitle: notif.title,
                createdAt: new Date(),
            })
        }
        notif.beenSent = true
        await notif.save()
        return { success: true }
    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Send Global Notification",        
            component: "sendGlobalNotifService()",
            input: { globalNotifID, usersTo }
        })
        return { success: false, errMsg }
    }
}


export type CreateWelcomeNotifServiceType =
  | { success: true }
  | { success: false, errMsg: string }


export async function createWelcomeNotifService(userID: string) : Promise<CreateWelcomeNotifServiceType> {

    try {
        await connectDB()   
        await Notification.create({
            seen: false,
            userIDFrom: "",
            userIDTo: userID,
            isAppNotification: true,
            notifType: "global",
            postID: "",
            isGlobal: true,
            globalMessage: `Check out our quick tutorial to get started: https://placesbeen.vercel.app/tutorial` ,
            globalTitle: "Welcome to PlacesBeen! 🎉",
            createdAt: new Date()
        })  
        return { success: true }
    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Create welcome notification",        
            component: "createWelcomeNotifService()",
            input: { userID }
        })
        return { success: false, errMsg }
    }
}