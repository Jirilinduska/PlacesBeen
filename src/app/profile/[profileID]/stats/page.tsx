import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { clerkClient } from "@clerk/nextjs/server"
import { Box, Typography } from "@mui/material"
import { notFound } from "next/navigation"

type Props = {
    params: Promise<{ profileID: string }>
}

export default async function ProfileStatsPage({ params } : Props) {

    const { profileID } = await params

    const client = await clerkClient()
    const user = await client.users.getUser(profileID)
    if(!user) return notFound()

    await connectDB()
    const posts: IPost[] = (await Post.find({ userID: profileID }).lean<IPost[]>())
        .map(x => ({
        ...x,
        _id: x._id.toString(),
        tripDate: new Date(x.tripDate), 
    }))

    const allPostsCount = posts.length
    const postsBeenCount = posts.filter(x => x.beenThere).length
    const postsWantVisitCount = posts.filter(x => !x.beenThere).length
    const privatePostsCount = posts.filter(x => !x.isPublic).length
    const publicPostsCount = posts.filter(x => x.isPublic).length

  return (
    <Box display="flex" alignItems="center" justifyContent="center" flexDirection="column" color="black" p={2}>
        <Typography variant="h6" fontWeight={600}>Profile Stats</Typography>

        <Typography>Created At: {new Date(user.createdAt).toLocaleDateString()}</Typography>
        
        <Typography variant="h6" fontWeight={600}>Posts</Typography>
        <Typography>Posts: {allPostsCount}</Typography>
        <Typography>Been there: {postsBeenCount}</Typography>
        <Typography>Want visit: {postsWantVisitCount}</Typography>
        <Typography>Private posts: {privatePostsCount}</Typography>
        <Typography>Public visit: {publicPostsCount}</Typography>

        <Typography variant="h6" fontWeight={600}>Achievements</Typography>
    </Box>
  );
}