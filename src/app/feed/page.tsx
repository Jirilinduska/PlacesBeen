import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Box } from "@mui/material"
import { Post } from "@/models/Post"
import { Metadata } from "next"
import PostsList from "@/components/PostsList"

export const metadata: Metadata = {
    title: "Feed",
  }

export default async function FeedPage() {
  await connectDB()
  const posts: IPost[] = (await Post.find({ beenThere: true, isPublic: true, isReported: false })
    .sort({ tripDate: -1 })
    .limit(10)
    .lean<IPost[]>())
    .map((x) => ({
      ...x,
      _id: x._id.toString(),
      tripDate: new Date(x.tripDate),
    }))

  return (
    <Box bgcolor="white" minHeight="100vh">
      <PostsList 
        beenThere="both"
        initialPosts={posts}
        isPublic="yes"
        userID={null}
        paddingY={16}
      />
    </Box>
  )
}