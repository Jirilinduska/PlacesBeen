export type UploadImageResult =
  | { success: true; url: string }
  | { success: false; errMsg: string }

export const uploadImage = async (
  e: React.ChangeEvent<HTMLInputElement>,
): Promise<UploadImageResult> => {
  if (!e.target.files || e.target.files.length === 0) {
    return { success: false, errMsg: "No file selected" }
  }

  const file = e.target.files[0]

  if (!file.type.startsWith("image/")) {
    return { success: false, errMsg: "Only image files are allowed (jpg, png, etc.)" }
  }

  if (file.size > 5 * 1024 * 1024) {
    return { success: false, errMsg: "File is too large (max 5 MB)" }
  }

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!
  const uploadPreset = "places_been_unsigned" 

  try {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("upload_preset", uploadPreset)
    formData.append("folder", "places_been")

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body: formData,
    })

    const data = await res.json()

    if (res.ok && data.secure_url) {
      return { success: true, url: data.secure_url }
    } else {
      return { success: false, errMsg: data.error?.message || "Upload failed" }
    }
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected error while uploading image"
    return { success: false, errMsg: message }
  }
}
