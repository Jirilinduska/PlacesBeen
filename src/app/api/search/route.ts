//     GET /api/search?type=location&query=Praha
// GET /api/search?type=postId&query=12345
// GET /api/search?type=userId&query=abcde


// type: "location" | "postId" | "userId"

import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import mongoose from "mongoose"
import { NextRequest, NextResponse } from "next/server"


export async function GET(req: NextRequest) {

    let posts: IPost[] = []

    try {
        const { searchParams } = new URL(req.url)
        const type = searchParams.get("type")
        const query = searchParams.get("query") 
        
        await connectDB()

        if (type === "location" && query) {
            const cleanQuery = query.trim().replace(/\s+/g, "");
            posts = await Post.find({
                placeName: { $regex: `.*${cleanQuery}.*`, $options: "i" }
            })
            .sort({ createdAt: -1 })
            .lean<IPost[]>()
            
        }

        if (type === "postId" && query) {
            if (!mongoose.Types.ObjectId.isValid(query)) {
              return NextResponse.json([])
            }
            const postWithID = await Post.findById(query).lean<IPost | null>()
            posts = postWithID ? [postWithID] : []
        }

        if(type === "userId" && query) {
            const postsDB = await Post.find({ userID: query }).sort({ createdAt: -1 }).lean<IPost[]>()
            posts = postsDB.length === 0 ? [] : postsDB
        }
       
        const formatted = posts.map((x) => ({
            ...x,
            _id: x._id.toString(),
            tripDate: new Date(x.tripDate),
        }))

        return NextResponse.json(formatted)

    } catch (error) {
        console.error(error);
        return NextResponse.json([], { status: 500 })
    }
}