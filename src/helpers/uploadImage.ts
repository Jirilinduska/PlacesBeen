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

  try {
    const base64data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onloadend = () => resolve(reader.result as string)
      reader.onerror = reject
    })

    const res = await fetch("/api/image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: base64data }),
    })

    const data = await res.json()

    if (res.ok && data?.url) {
      return { success: true, url: data.url }
    } else {
      return {
        success: false,
        errMsg: data?.errMsg || "Upload failed. Please try again.",
      }
    }
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Unexpected error while uploading image"

    return { success: false, errMsg: message }
  }
}
