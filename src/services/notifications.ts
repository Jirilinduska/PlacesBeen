import { getUserFromClerk } from "@/app/actions"
import { handleError } from "@/helpers/handleError"
import { INotification, INotificationWithUserData, NotifType } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Notification } from "@/models/Notification"
import { auth, clerkClient } from "@clerk/nextjs/server"

export type GetNotificationsServiceType =
  | { success: true, notifications: INotificationWithUserData[], unseen: number }
  | { success: false, errMsg: string }


export async function getNotificationsService(limit: number, skip: number) : Promise<GetNotificationsServiceType> {

    const { userId } = await auth()

    try {
        await connectDB()
        const notifsDB = await Notification.find({ userIDTo: userId })
            .sort({ createdAt: -1 })
            .lean<INotification[]>()
            .limit(limit)
            .skip(skip)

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


export async function createNotificationService(userIDTo: string, notifType: NotifType, isAppNotification?: boolean, userIDFrom?: string, postID?: string) : Promise<CreateNotificationServiceType> {
    try {
        await connectDB()

        // TODO - tady io
        // io.to(userIDTo).emit("notify", {
        //     type: notifType,
        //     from: userIDFrom,
        //   })

        await Notification.create({
            seen: false,
            userIDTo,
            notifType,
            isAppNotification,
            userIDFrom,
            createdAt: new Date(),
            postID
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


export async function deleteNotifService(notifID: string | null, userID: string | null) : Promise<DeleteNotifServiceType> {

    try {
        await connectDB()

        if(notifID) await Notification.findByIdAndDelete(notifID)

        if(userID) await Notification.deleteMany({ userIDTo: userID })
        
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

export type createGlobalNotifServiceType =
  | { success: true }
  | { success: false, errMsg: string }


export async function createGlobalNotifService(message: string, title: string) : Promise<createGlobalNotifServiceType> {

    try {
        const client = await clerkClient()
        const users = (await client.users.getUserList()).data
        await connectDB()

        const notifications = users.map(u => ({
            seen: false,
            userIDTo: u.id,
            notifType: "global",
            isAppNotification: true,
            userIDFrom: "",
            isGlobal: true,
            globalMessage: message,
            globalTitle: title,
            createdAt: new Date(),
        }))

        await Notification.insertMany(notifications)
        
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