import { Activity } from "@/models/Activity"
import { UserMongo } from "@/models/UserMongo"
import { deleteAllPostsService } from "./posts"
import { auth, clerkClient } from "@clerk/nextjs/server"
import { handleError } from "@/helpers/handleError"
import { connectDB } from "@/lib/mongo"
import { changeUsernameClerk, createWelcomeNotif } from "@/app/actions"
import { createActivityService } from "./activities"
import { deleteNotifService } from "./notifications"
import { deleteUsersAchievementService, handleAchievement } from "./achievements"
import { Reactions } from "@/models/Reactions"
import { Post } from "@/models/Post"
import { Report } from "@/models/Report"

export type GetUserFromMongoServiceType =
  | { success: true, profileBG: string  }
  | { success: false, errMsg: string }

export async function getUserFromMongoService(userID: string) : Promise<GetUserFromMongoServiceType> {
    try {
        await connectDB()
        const user = await UserMongo.findOneAndUpdate(
            { userIDClerk: userID },
            { $setOnInsert: { userIDClerk: userID } },
            { upsert: true, new: true }
        )
        return { success: true, profileBG: user.profileBgImg }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Get user from mongoDB",
            component: "getUserFromMongoService()",
            input: { userID }
        })
        return { success: false, errMsg }
    }  
}

export type GetLastTimeActiveServiceType =
  | { success: true, lastTimeActive: Date  }
  | { success: false, errMsg: string }

export async function getLastTimeActiveService(userID: string) : Promise<GetLastTimeActiveServiceType> {
    try {
        await connectDB()
        const user = await UserMongo.findOne({ userIDClerk: userID })
        if(!user) {
            throw new Error("User not found")
        }
        return { success: true, lastTimeActive: user.lastActive }
    } catch (error: unknown) {
        console.log(error)
        return { success: false, errMsg: "Something went wrong" }
    }  
}
export type UpdateLastTimeActiveServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function updateLastTimeActiveService() : Promise<UpdateLastTimeActiveServiceType> {
    try {
        const { userId } = await auth()
        await connectDB()
        await UserMongo.updateOne({ userIDClerk: userId }, { lastActive: new Date() })
        return { success: true }
    } catch (error: unknown) {
        console.log(error)
        return { success: false, errMsg: "Something went wrong" }
    }  
}

export type UpdateProfileBgServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function updateProfileBgService(userID: string, imgUrl: string) : Promise<UpdateProfileBgServiceType> {
    try {
        await connectDB()
        const user = await UserMongo.findOne({ userIDClerk: userID })
        user.profileBgImg = imgUrl
        await user.save()
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Update profile background image",
            component: "updateProfileBgService()",
            input: { userID, imgUrl }
        })
        return { success: false, errMsg }
    }  
}

// Delete account
export type DeleteUserForoverServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function deleteUserForoverService(clerkUserIdToDelete: string) : Promise<DeleteUserForoverServiceType> {
    try {
        const client = await clerkClient()
        const userClerk = await client.users.getUser(clerkUserIdToDelete)
        if(!userClerk) {
            throw new Error(`User with ID ${clerkUserIdToDelete} not found in clerk database`)
        }

        if(userClerk.publicMetadata.canBeDeleted === false) {
            return { success: false, errMsg: "This account cannot be deleted" }
        }

        await connectDB()

        const userMongo = await UserMongo.findOne({ userIDClerk: clerkUserIdToDelete })
        if(!userMongo) {
            throw new Error(`User with ID ${clerkUserIdToDelete} not found in mongo database`)
        }

        // Smazání aktivit
        await Activity.deleteMany({ userID: clerkUserIdToDelete })

        // Smazání všech posts, images, reakcí
        await deleteAllPostsService(clerkUserIdToDelete)

        // Smazání notifikací 
        await deleteNotifService(null, clerkUserIdToDelete)

        // Smazání achievements
        await deleteUsersAchievementService(clerkUserIdToDelete)

        // Reports
        await Report.deleteMany({ reportedBy: clerkUserIdToDelete })

        // Smazání označení (tagged)
        await Post.updateMany(
            { taggedUsers: { $in: [clerkUserIdToDelete] } },
            { $pull: { taggedUsers: clerkUserIdToDelete } }
          )

        // Smazat reakce 
        await Reactions.updateMany({},
            {
              $pull: {
                hearts: clerkUserIdToDelete,
                trees: clerkUserIdToDelete,
                mountains: clerkUserIdToDelete,
                water: clerkUserIdToDelete,
                bikes: clerkUserIdToDelete,
              },
            }
        )

        // Vytvořit aktivitu při delete
        await createActivityService(clerkUserIdToDelete, "deleted_acc")

        // Smazání uživatele clerk, mongo
        await client.users.deleteUser(clerkUserIdToDelete)
        await UserMongo.findOneAndDelete({ userIDClerk: clerkUserIdToDelete })

        return { success: true  }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Delete user forever",
            component: "deleteUserForoverService()",
            input: { clerkUserIdToDelete }
        })
        return { success: false, errMsg }
    }
    
}

// Při registraci
export type CompleteProfileSignUpServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function completeProfileSignUpService(userID: string, username: string) : Promise<CompleteProfileSignUpServiceType> {
    try {
        const result = await changeUsernameClerk(userID, username.trim())
        if(!result.success) {
            return { success: false, errMsg: result.errMsg }
        }
        
        const client = await clerkClient()
        
        await client.users.updateUser(userID, {
          publicMetadata: {
            role: "user",
            mapID: "default",
            canBeDeleted: true
          },
        })

        // Nemělo by nikdy nastat, že dokument už je v DB.
        const isAlreadyIn = await UserMongo.findOne({ userIDClerk: userID })
        if(!isAlreadyIn) {
            await UserMongo.create({ profileBgImg: "", userIDClerk: userID, geogeoapifyPlaceIDs: [], achievements: [], lastActive: new Date() })  
        }

        await createActivityService(userID, "sign_up")

        // Welcome notifikace
        await createWelcomeNotif(userID)
        await handleAchievement(userID, "complete_profile")

        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Complete Profile After Sign Up",
            component: "completeProfileSignUpService()",
            input: { userID, username }
        })
        return { success: false, errMsg }
    }  
}