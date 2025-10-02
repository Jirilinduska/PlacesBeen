import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { PostInfo } from "@/components/PostsInfo"
import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { Typography } from "@mui/material"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Posts",
}

export default async function AppDashboardPostsPage() {

    await connectDB()
    const posts = await Post.find().lean<IPost[]>()
    const postsCount = posts.length
    const postsBeen = posts.filter(x => x.beenThere).length
    const postsWantVisit = posts.filter(x => !x.beenThere).length

  return (
    <AppDashboardWrapper>
        <Typography mb={2} variant="h6" fontWeight={600}>Posts</Typography>
        <PostInfo 
            postsCount={postsCount}
            postsBeen={postsBeen}
            postsWantVisit={postsWantVisit}
        />
    </AppDashboardWrapper>
  );
}