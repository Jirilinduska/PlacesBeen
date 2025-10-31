import NothingToSeeHere from "@/components/NothingToSeeHere"
import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { Box } from "@mui/material"
import { Post as PostComponent } from "@/components/Post"


type Props = {
    params: Promise<{ profileID: string }>
}

export default async function TaggedPage({ params } : Props) {

    const { profileID } = await params
    await connectDB()

    const postsDB = await Post.find({
        taggedUsers: { $in: [profileID] },
        isPublic: true,
        isReported: false
      }).lean<IPost[]>()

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