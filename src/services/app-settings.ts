import { handleError } from "@/helpers/handleError"
import { CloudinaryResource, IAppSettings } from "@/interfaces/interfaces"
import cloudinary from "@/lib/cloudinary"
import { connectDB } from "@/lib/mongo"
import { AppSettings } from "@/models/AppSettings"
import { deleteImageFromCloudinaryService, deleteMultipleImagesFromCloudinaryService } from "./cloudinary"
import { Post } from "@/models/Post"
import { Notification } from "@/models/Notification"
import { createNotification } from "@/app/actions"


export type GetAdminAppSettingsServiceType =
  | { success: true, appSettings: IAppSettings }
  | { success: false, errMsg: string }

export async function getAdminAppSettingsService() : Promise<GetAdminAppSettingsServiceType> {
    try {
        await connectDB()
        let appSettingsDB = await AppSettings.findOne().lean<IAppSettings>()
        if(!appSettingsDB) {
            const created = await AppSettings.create({})
            appSettingsDB = created.toObject()
        } 

        const appSettings: IAppSettings = {
            maintenance: appSettingsDB?.maintenance || false,
            profileBgImages: appSettingsDB?.profileBgImages || [],
            unusedImagesLastScan: appSettingsDB?.unusedImagesLastScan || new Date()
        }

        return { success: true, appSettings }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error,{
            action: "Get Admin Settings Data",
            component: "getAdminAppSettingsService()"
        })
        return { success: false, errMsg }
    }
}

export type UploadAdminProfileBgImageServiceType =
  | { success: true, imgUrl: string }
  | { success: false, errMsg: string }

export async function uploadAdminProfileBgImageService(base64data: string) : Promise<UploadAdminProfileBgImageServiceType> {
    try {
        await connectDB()
        const appSettings = await AppSettings.findOne()
        const uploaded = await cloudinary.uploader.upload(base64data, {
            folder: "places_been", 
        })
        const imgUrl = uploaded.secure_url 
        appSettings.profileBgImages.push(imgUrl)
        await appSettings.save()
        return { success: true, imgUrl }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Upload new profile bg by admin",
            component: "uploadAdminProfileBgImageService()",
            input: { base64data }
        })
        return { success: false, errMsg }
    }
}
export type RemoveAdminProfileBgImageServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function removeAdminProfileBgImageService(imageUrl: string) : Promise<RemoveAdminProfileBgImageServiceType> {
    try {
        await connectDB()
        const appSettings = await AppSettings.findOne()
        const result = await deleteImageFromCloudinaryService(imageUrl)
        if(result.success) {
            const newArr = appSettings.profileBgImages.filter((x: string) => x !==imageUrl)
            appSettings.profileBgImages = newArr
            await appSettings.save()
            return { success: true }
        } else {
            return { success: false, errMsg: result.errMsg }
        }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Remove profile bg by admin",
            component: "removeAdminProfileBgImageService()",
            input: { imageUrl }
        })
        return { success: false, errMsg }
    }
}

export type GetProfileBackgroundsServiceType =
  | { success: true, images: string[] }
  | { success: false, errMsg: string }

export async function getProfileBackgroundsService() : Promise<GetProfileBackgroundsServiceType> {
    try {
        await connectDB()
        const appSettings = await AppSettings.findOne()
        return { success: true, images: appSettings.profileBgImages }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Get profile background",
            component: "getProfileBackgroundsService()"
        })
        return { success: false, errMsg }
    }
}

export type DeletePostByAdminServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function deletePostByAdminService(postID: string) : Promise<DeletePostByAdminServiceType> {
    try {
        await connectDB()
        const post = await Post.findById(postID)
        
        if (post.images.length > 0) {
            await deleteMultipleImagesFromCloudinaryService(post.images)
        }
        await Post.findByIdAndDelete(postID)
        await createNotification(post.userID, "post_deleted", true, "", "")
        return { success: true}
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Delete post by admin",
            component: "deletePostByAdminServic()",
            input: { postID }
        })
        return { success: false, errMsg }
    }
}

export type DeletePostImageAdminServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function deletePostImageByAdminService(imgUrl: string, postID: string) : Promise<DeletePostImageAdminServiceType> {
    try {
        await connectDB()
        const post = await Post.findById(postID)
        if(!post) throw new Error("Post not found")
        
        if (post.images.includes(imgUrl)) {
            await deleteImageFromCloudinaryService(imgUrl)
            post.images = post.images.filter((x: string) => x !== imgUrl)
            await post.save()
        }
        return { success: true}
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Delete post image by admin",
            component: "deletePostImageByAdminService()",
            input: { imgUrl, postID }
        })
        return { success: false, errMsg }
    }
}

export type ScanUnusedImagesServiceType =
  | { success: true, images: string[] }
  | { success: false, errMsg: string }

export async function scanUnusedImagesService() : Promise<ScanUnusedImagesServiceType> {
    try {
        await connectDB()
        const cloudinaryImages = await cloudinary.api.resources({
            type: "upload",
            resource_type: "image",
            prefix: "places_been/",
            max_results: 500,
        })

        const allCloudinaryUrls: string[] = cloudinaryImages.resources.map(
            (r: CloudinaryResource) => r.secure_url
        )

        const posts = await Post.find({}, { images: 1 }) 
        const usedPostImages: string[] = posts.flatMap((post) => post.images || [])
        const appSettings = await AppSettings.findOne()
        const usedAppImages: string[] = appSettings?.profileBgImages || []
        const allUsedImages = [...usedPostImages, ...usedAppImages]
        const unusedImages = allCloudinaryUrls.filter((url) => !allUsedImages.includes(url))
        appSettings.unusedImagesLastScan = new Date()
        await appSettings.save()
        return { success: true, images: unusedImages }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Scan unused images",
            component: "scanUnusedImagesService()",
        })
        return { success: false, errMsg }
    }
}
export type DeleteUnusedImagesServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function deleteUnusedImagesService(imgArr: string[]) : Promise<DeleteUnusedImagesServiceType> {
    try {
        await deleteMultipleImagesFromCloudinaryService(imgArr)
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Delete unused images",
            component: "deleteUnusedImagesService()",
            input: { imgArr }
        })
        return { success: false, errMsg }
    }
}