import { createActivity } from "@/app/actions"
import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { Reactions } from "@/models/Reactions"
import { auth } from "@clerk/nextjs/server"
import { FilterQuery } from "mongoose"
import { NextRequest, NextResponse } from "next/server"


// CREATE NEW POST 
export async function POST(req: NextRequest) {

    const { userId } = await auth()

    if(!userId) return // TODO 

    const body = await req.json()
    await connectDB()
    
    try {
        
        const newPost = await Post.create({
            ...body,
            tripDate: new Date(body.tripDate),
            userID: userId,
        })

        await Reactions.create({ postID: newPost._id })
        await createActivity(userId, "upload_post", "", newPost._id)
        return NextResponse.json({ success: true }, { status: 201 })

    } catch (error) {
        console.log(error)
        return NextResponse.json({ error: "Creating post failed" }, { status: 500 })
    }
}

// TODO - smazat :) 
export async function GET(req: Request) {
    await connectDB()
  
    const { searchParams } = new URL(req.url)
    const skip = Number(searchParams.get("skip") ?? 0)
    const limit = Number(searchParams.get("limit") ?? 10)
    const createdBy = searchParams.get("createdBy")
    const beenThere = searchParams.get("beenThere")
    const isPublic = searchParams.get("isPublic")

    const filter: FilterQuery<IPost> = {}

    if (beenThere === "yes") {
        filter.beenThere = true
    } else if (beenThere === "no") {
        filter.beenThere = false
    } 

    if (isPublic === "yes") {
        filter.isPublic = true
    } else if (isPublic === "no") {
        filter.isPublic = false
    }

    if (createdBy) {
        filter.createdBy = createdBy
    }

  
    const posts = await Post.find(filter)
        .sort({ createdAt: -1 }) 
        .limit(limit)
        .lean<IPost[]>()

  
    const formatted = posts.map((x) => ({
      ...x,
      _id: x._id.toString(),
      tripDate: new Date(x.tripDate),
    }))
  
    return NextResponse.json(formatted)
  }