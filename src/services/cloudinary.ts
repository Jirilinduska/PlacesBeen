import { handleError } from "@/helpers/handleError"
import cloudinary, { getPublicIdFromUrl } from "@/lib/cloudinary"

export type DeleteImageFromCloudinaryServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function deleteImageFromCloudinaryService(imgPublicUrl: string) : Promise<DeleteImageFromCloudinaryServiceType> {
    try {
        const publicID = getPublicIdFromUrl(imgPublicUrl)
        if (!publicID) {
            throw new Error("Something went wrong")
        }
        await cloudinary.uploader.destroy(publicID)
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Delete image from cloudinary",
            component: "deleteImageFromCloudinaryService()",
            input: { imgPublicUrl }
        })
        return { success: false, errMsg }
    }
}

export type GetCloudinaryFolderStatsServiceType =
  | { success: true, data: { totalCount: number } }
  | { success: false, errMsg: string }

export async function getCloudinaryFolderStatsService(): Promise<GetCloudinaryFolderStatsServiceType> {
  try {
    let totalCount = 0
    let nextCursor: string | undefined
    const folder = "places_been"

    do {
      const res = await cloudinary.api.resources({
        type: "upload",
        resource_type: "image",
        prefix: `${folder}/`,
        max_results: 500,
        next_cursor: nextCursor,
      })

      totalCount += res.resources.length
      nextCursor = res.next_cursor
    } while (nextCursor)

    return {
      success: true,
      data: { totalCount },
    }
  } catch (error: unknown) {
    const { errMsg } = await handleError(error, {
      action: "Get Cloudinary folder stats",
      component: "getCloudinaryFolderStatsService()",
    })
    return { success: false, errMsg }
  }
}



export async function deleteMultipleImagesFromCloudinaryService(images: string[]) {
    for (const x of images) {
        const res = await deleteImageFromCloudinaryService(x)
        if (!res.success) {
          throw new Error("Error during deleting image from cloud")
        }
    }
}