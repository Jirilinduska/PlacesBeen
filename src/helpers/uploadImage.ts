export type UploadImageResult =
  | { success: true; url: string }
  | { success: false; errMsg: string }

type ImageUploadResponse =
  | { success: true; url: string }
  | { success: false; errMsg: string }
  | Record<string, unknown>

export const uploadImage = async (
  e: React.ChangeEvent<HTMLInputElement>,
): Promise<UploadImageResult> => {
  if (!e.target.files || e.target.files.length === 0) {
    return { success: false, errMsg: "No file selected" }
  }

  const file = e.target.files[0]
  if (file.size > 5 * 1024 * 1024) {
    return { success: false, errMsg: "File is too large (max 5 MB)" }
  }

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

    // ✅ Přečti celé tělo jako text jen jednou
    const raw = await res.text()

    let data: ImageUploadResponse | null = null
    try {
      data = JSON.parse(raw)
    } catch {
      // Server vrátil nevalidní JSON
      return {
        success: false,
        errMsg: raw || "Server returned invalid response (not JSON)",
      }
    }

    if (res.ok && data && "url" in data) {
      return { success: true, url: data.url as string }
    } else {
      return {
        success: false,
        errMsg:
          (data && "errMsg" in data && typeof data.errMsg === "string"
            ? data.errMsg
            : undefined) || "Upload failed. Please try again.",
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
