import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { auth, clerkClient } from "@clerk/nextjs/server"
import { Box, Typography } from "@mui/material"
import { notFound, redirect } from "next/navigation"
import { NotFound } from "@/components/NotFound"
import { Metadata } from "next"
import { Post as PostComponent } from "@/components/Post"

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { postID } = await params
    try {
        const decodedPostID = decodeURIComponent(postID)
        const post = await Post.findById(decodedPostID).lean<IPost>()
        if(!post) return { title: "Post not found" }

        const client = await clerkClient()
        const username = (await client.users.getUser(post.userID)).username

        const title = post.beenThere 
            ? `${username} visited ${post.placeName}`
            : `${username} wants visit ${post.placeName}`
  
      return {
        title: title,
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

export default async function PostPage({ params } : Props) {
    const { userId } = await auth()
    const { postID } = await params
    const decodedPostID = decodeURIComponent(postID)
    await connectDB()
    const postDB = await Post.findById(decodedPostID).lean<IPost>()
    if(!postDB) return notFound()

    const post = {
        ...postDB,
        _id: postDB._id.toString(),
    }

    if(!post.beenThere && (userId !== post.userID)) {
        redirect(`/`)
    }

    if(postDB.isReported) {
        return (
            <Box bgcolor="white" minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
                <NotFound 
                    message="This post is being reviewed by our team"
                    btnTitle="Home"
                    href="/"
                    showBtn
                />
            </Box>
        )
    }
    
    if( (post.userID !== userId) && (!post.isPublic) ) {
        return (
            <Box bgcolor="white" minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
                <Typography>This post is private.</Typography>
                <NotFound
                    message="This post is private"
                    btnTitle="Feed"
                    href="/feed"
                    showBtn
                />
            </Box>
        )
    }

  return (
    <Box bgcolor="white" minHeight="100vh">

        <Box py={10} px={{ xs: 2, md: 10, lg: 16 }} color="black">

            <PostComponent
                data={post}
                fullWidth
                imagesHeight="600px"
            />

        </Box>
        
    </Box>
  );
}