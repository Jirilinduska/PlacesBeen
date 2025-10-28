import NothingToSeeHere from "@/components/NothingToSeeHere"
import { requireAuth } from "@/helpers/requireAuth"
import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { Post as PostComponent} from "@/components/Post"
import { Box } from "@mui/material"
import { redirect } from "next/navigation"

type Props = {
    params: Promise<{ profileID: string }>
}

export default async function ProfileSavedPostsPage({ params } : Props) {

    const { profileID } = await params
    const userId = await requireAuth()
    if(userId !== profileID) {
        redirect(`/profile/${profileID}`)
    }
    await connectDB()
    const postsDB = await Post.find({ savedBy: userId }).lean<IPost[]>()

    const posts = postsDB.map((x) => ({
        ...x,
        _id: x._id.toString()
    }))


  return (
    <Box display="flex" alignItems="center" justifyContent="center" flexDirection="column">
        {posts.length === 0 && <NothingToSeeHere />}
        {posts.length > 0 && 
            posts.map(x => <PostComponent key={x._id} data={x} />)
        }
    </Box>
  );
}