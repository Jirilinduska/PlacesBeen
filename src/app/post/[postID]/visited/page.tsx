import { MarkPostAsVisited } from "@/components/MarkPostAsVisited"
import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { auth } from "@clerk/nextjs/server"
import { Box } from "@mui/material"
import { Metadata } from "next"
import { notFound, redirect } from "next/navigation"

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { postID } = await params
  try {
      const decodedPostID = decodeURIComponent(postID)
      const post = await Post.findById(decodedPostID).lean<IPost>()

    return {
      title: `${post?.placeTitle} - mark as visited`,
    }
  } catch {
    return {
      title: "Post not found",
    }
  }
}

type Props = {
    params: Promise<{ postID: string }>
}

export default async function MarkAsVisitedPostPage({ params } : Props) {

    const { userId } = await auth()
    const { postID } = await params
    
    await connectDB()
    const post = await Post.findById(postID).lean<IPost>()

    if(!post) return notFound()
    if(post.beenThere) redirect(`/post/${postID}`)  
    if(post.userID !== userId) return notFound()

    const postData = {
        ...post,
        _id: post._id.toString()
    }

  return (
    <Box minHeight="100vh">
        <MarkPostAsVisited data={postData}/>
    </Box>
  );
}