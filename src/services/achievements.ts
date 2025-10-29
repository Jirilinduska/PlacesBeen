import { createNotification } from "@/app/actions"
import { handleError } from "@/helpers/handleError"
import { requireAuth } from "@/helpers/requireAuth"
import { AchievementID, IPost, IUserAchievement } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Achievement } from "@/models/Achievement"
import { Post } from "@/models/Post"
import { UserMongo } from "@/models/UserMongo"

export const handleAchievement = async(userID: string, achievementID: AchievementID) => {
    const user = await UserMongo.findOne({ userIDClerk: userID });
    if (!user) return;
  
    let achievement = user.achievements.find((x: IUserAchievement) => x.code === achievementID);
  
    if (!achievement) {
      achievement = { code: achievementID, completed: true, achievedAt: new Date(), animationShown: false }
      await createNotification(userID, "new_achievement", true, undefined, undefined, achievementID)
      user.achievements.push(achievement)
    } else if (!achievement.completed) {
      achievement.completed = true;
      achievement.achievedAt = new Date();
      achievement.animationShown = false;
      await createNotification(userID, "new_achievement", true, undefined, undefined, achievementID)
    } else {
      return
    }
  
    await user.save()
  
    const globalAchievement = await Achievement.findOne({ code: achievementID });
    if (!globalAchievement.completedBy.includes(userID)) {
      globalAchievement.completedBy.push(userID);
      await globalAchievement.save();
    }
  
    return true
}  

export type HandlePostsAchievementsServiceType = 
  | { success: true }
  | { success: false }

export async function handlePostsAchievementsService(userID: string) : Promise<HandlePostsAchievementsServiceType> {
    try {
        await connectDB()

        // First post 
        const posts = (await Post.find({ userID }).lean<IPost[]>())
        if(posts.length === 1) {
            await handleAchievement(userID, "first_post")
        }

        // Visited 10 places
        if(posts.filter(x => x.beenThere).length === 10) {
            await handleAchievement(userID, "visited_10")
        } 

        // Visited 50 places
        if(posts.filter(x => x.beenThere).length === 50) {
            await handleAchievement(userID, "visited_50")
        } 

        // Visited 100 places
        if(posts.filter(x => x.beenThere).length === 100) {
            await handleAchievement(userID, "visited_100")
        } 

        // Want visit 10 places
        if(posts.filter(x => !x.beenThere).length === 10) {
            await handleAchievement(userID, "want_visit_10")
        } 

        // Tag a friend
        if(posts.filter(x => x.taggedUsers.length > 0).length > 0) {
            await handleAchievement(userID, "tag_user")
        } 

        return { success: true }
    } catch (error: unknown) {
        await handleError(error,{
            action: "Handle Posts Achievements",
            component: "handlePostsAchievementsService()",
        })
        return { success: false }
    }
}

export type MarkAchievementAsSeenServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function markAchievementAsSeenService(achievementCode: AchievementID) : Promise<MarkAchievementAsSeenServiceType> {
    try {
        const userId = await requireAuth()
        await connectDB()
        const user = await UserMongo.findOne({ userIDClerk: userId })
        if(!user) throw new Error(`User with ${userId} not found in mongoDB`)
        const achievement = user.achievements.find((x: IUserAchievement) => x.code === achievementCode)
        if(!achievement) throw new Error(`Achievement: ${achievementCode} with ${userId} not found in mongoDB`)
        achievement.animationShown = true
        await user.save()
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Mark achievement animation as seen",
            component: "markAchievementAsSeenService()",
        })
        return { success: false, errMsg }
    }
}

export type DeleteUsersAchievementServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function deleteUsersAchievementService(userID: string) : Promise<DeleteUsersAchievementServiceType> {
    try {
        await connectDB()
        await Achievement.updateMany(
            { completedBy: userID },
            { $pull: { completedBy: userID } }
        )
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Mark achievement animation as seen",
            component: "markAchievementAsSeenService()",
        })
        return { success: false, errMsg }
    }
}


export type CreateAchievementServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function createAchievementService() : Promise<CreateAchievementServiceType> {
    try {
        await connectDB()

        const achCode: AchievementID = "tag_user"
        const achTitle = "Friendly Traveler"
        const achDescription = "Visit place with your friend."
        const completedBy: string[] = []

        await Achievement.create({
            code: achCode,
            title: achTitle,
            description: achDescription,
            completedBy: completedBy
        })
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Create Achievement",
            component: "createAchievementService()",
        })
        return { success: false, errMsg }
    }
}