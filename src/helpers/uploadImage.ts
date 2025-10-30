export const uploadImage = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ): Promise<string | null> => {
    if (!e.target.files || e.target.files.length === 0) return null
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
        body: JSON.stringify({ image: base64data })
      })

      if(res.ok) {
        const data = await res.json()
        return data.url 
      }
  
      return null
    } catch (err) {
      console.error("Upload failed:", err)
      return null
    }
  }
  