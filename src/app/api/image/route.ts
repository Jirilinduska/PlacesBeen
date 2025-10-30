// import { NextRequest, NextResponse } from "next/server"
// import cloudinary from "@/lib/cloudinary";

// export async function POST(req: NextRequest) {
//     try {
//         const { image } = await req.json()
//         const uploadRes = await cloudinary.uploader.upload(image, {
//           folder: "places_been",
//         })
//         return NextResponse.json({ url: uploadRes.secure_url })
//       } catch (err) {
//         console.error(err)
//         return NextResponse.json({ error: "Upload failed" }, { status: 500 })
//       }
// }

import { handleError } from "@/helpers/handleError"
import cloudinary from "@/lib/cloudinary"

export async function POST(req: Request) {
  try {
    const { image } = await req.json()
    if (!image) return Response.json({ success: false, errMsg: "No image provided" })

    const uploadRes = await cloudinary.uploader.upload(image, {
      folder: "places_been",
      resource_type: "auto",
    })

    return Response.json({ success: true, url: uploadRes.secure_url })
  } catch (err: unknown) {
    handleError(err, {
      route: "/api/image",
      action: "Upload image to cloudinary",
    })
    return Response.json({ success: false, errMsg: err})
  }
}

