import { deleteImageFromCloudinary } from "@/app/actions"
import { handleError } from "@/helpers/handleError"
import { IPost, IUserMongo } from "@/interfaces/interfaces"
import { getPublicIdFromUrl } from "@/lib/cloudinary"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { Reactions } from "@/models/Reactions"
import { auth } from "@clerk/nextjs/server"
import { deleteMultipleImagesFromCloudinaryService } from "./cloudinary"
import { createNotificationService } from "./notifications"
import { UserMongo } from "@/models/UserMongo"

export type UpdatePostServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function updatePostService(newPost: IPost) {
    
    const { userId } = await auth()
    const { _id, userID, ...updateData } = newPost

    if(userId !== newPost.userID) {
        throw new Error("You cannot do that")
    }

    if(newPost.images.length === 0 && newPost.beenThere) {
        return { success: false, errMsg: "Upload at least one image" }
    }

    try {
        await connectDB()
        const result = await Post.findOneAndUpdate(
            { _id, userID },
            { $set: updateData },
            { new: true }
        )
        if (!result) {
            throw new Error("Something went wrong")
        }

        if(result.taggedUsers.length > 0) {
            for(const u of result.taggedUsers) {
                await createNotificationService(u, "tagged_in_post", false, userId, result._id)
            }
        }

        return { success: true } as const
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Update Post",
            component: "updatePostService()",
            input: { newPost, userId}
        })
        return { success: false, errMsg }
    }
}

export type DeletePostServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function deletePostService(postID: string) : Promise<DeletePostServiceType> {

    const { userId } = await auth()
    if(!userId) throw new Error("Unauthorized")

    try {
        await connectDB()
        const post = await Post.findById(postID).lean<IPost>()
        if (!post) throw new Error("Post not found")
        if (post.userID !== userId) throw new Error("You cannot do that")
        
        if (post.images.length > 0) {
            await deleteMultipleImagesFromCloudinaryService(post.images)
        }

        if(post.placeID) {
            const user = await UserMongo.findOne({ userIDClerk: post.userID })
            if(!user) throw new Error("User not found")
            const newArr = user.geogeoapifyPlaceIDs.filter((x: string) => x !== post.placeID)
            user.geogeoapifyPlaceIDs = newArr
            await user.save()
        }


        await Post.findByIdAndDelete(postID)
        await Reactions.findOneAndDelete({ postID })

        return { success: true }

    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Delete Post",
            component: "deletePostService()",
            input: { postID, userId}
        })
        return { success: false, errMsg }
    }
}

export type ToggleSavePostByUserServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function toggleSavePostByUserService(postID: string) : Promise<ToggleSavePostByUserServiceType> {

    const { userId } = await auth()
    if(!userId) throw new Error("Unauthorized")

    try {
        await connectDB()  
        const post = await Post.findById(postID)
        if (!post) throw new Error("Post not found") 
        const isInSaved = post.savedBy.includes(userId)
        if(isInSaved) {
            const newArr = post.savedBy.filter((x: string) => x !== userId)
            post.savedBy = newArr
        } else {
            post.savedBy.push(userId)
        }
        await post.save()
        return { success: true }

    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Save Post By User",
            component: "savePostByUserServiceType()",
            input: { postID, userId}
        })
        return { success: false, errMsg }
    }
}

// TODO - dokončit type, error
export async function deleteAllPostsService(userID: string) {
    try {
        await connectDB()
        const posts = await Post.find({ userID })
        if(posts.length === 0) return { success: true }

        for(const p of posts) {
            const images = p.images
            if(images.length === 0) continue
            for(const i of images) {
                const publicID = getPublicIdFromUrl(i)
                if(publicID) await deleteImageFromCloudinary(publicID)
            }
            await Reactions.deleteMany({ postID: p._id })
        }

        await Post.deleteMany({ userID })
        return { success: true }

    } catch (error: unknown) {
        if (error instanceof Error) {
            return { success: false, errMsg: error.message }
        }
        return { success: false, errMsg: "Unknown error" }
    }
}