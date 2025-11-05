import { createActivity } from "@/app/actions"
import { handleError } from "@/helpers/handleError"
import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { Reactions } from "@/models/Reactions"
import { UserMongo } from "@/models/UserMongo"
import { handlePostsAchievementsService } from "@/services/achievements"
import { createNotificationService } from "@/services/notifications"
import { auth } from "@clerk/nextjs/server"
import { FilterQuery } from "mongoose"
import { NextRequest, NextResponse } from "next/server"


// CREATE NEW POST 
export async function POST(req: NextRequest) {

    const { userId } = await auth()
    if (!userId) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
    
    const body = await req.json()
    
    if(!body.placeName) {
        return NextResponse.json({ error: "Please enter place name" }, { status: 500 })
    }
    if(body.beenThere && body.images.length === 0) {
        return NextResponse.json({ error: "Please upload at least one image" }, { status: 500 })
    }

    const tripDate =
        body.tripDate && !isNaN(new Date(body.tripDate).getTime())
            ? new Date(body.tripDate)
            : new Date()
        
    try {
        await connectDB()

        const newPost = await Post.create({
            ...body,
            tripDate,
            userID: userId,
        })

        if(body.placeID) {
            const userMongoDB = await UserMongo.findOne({ userIDClerk: userId })
            if(userMongoDB.geogeoapifyPlaceIDs.includes(body.placeID)) {
                return NextResponse.json({ success: true }, { status: 201 })
            }
            userMongoDB.geogeoapifyPlaceIDs.push(body.placeID)
            await userMongoDB.save()
        }

        await Reactions.create({ postID: newPost._id })
        await createActivity(userId, "upload_post", "", newPost._id)

        handlePostsAchievementsService(userId) // bez await 

        if(newPost.taggedUsers.length > 0) {
            for(const u of newPost.taggedUsers) {
                await createNotificationService(u, "tagged_in_post", false, userId, newPost._id)
            }
        }
        
        return NextResponse.json({ success: true, postID: newPost._id }, { status: 201 })

    } catch (error: unknown) {
        handleError(error,{
            action: "Create post",
            input: { body },
            route: "/api/posts",
        })
        return NextResponse.json({ error: "Creating post failed" }, { status: 500 })
    }
}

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
        .skip(skip) 
        .limit(limit)
        .lean<IPost[]>()

  
    const formatted = posts.map((x) => ({
      ...x,
      _id: x._id.toString(),
      tripDate: new Date(x.tripDate),
    }))
  
    return NextResponse.json(formatted)
  }