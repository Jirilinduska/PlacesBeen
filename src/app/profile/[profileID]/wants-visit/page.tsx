import { auth  } from "@clerk/nextjs/server";
import { Box } from "@mui/material"
import { Post as PostComponent } from "@/components/Post";
import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { getProfilePosts } from "@/helpers/getProfilePosts"
import NoPostsFound from "@/components/NoPostsFound"
import PostsList from "@/components/PostsList"

type Props = {
    params: Promise<{ profileID: string }>
}

export default async function PlacesWantsVisitPage({ params }: Props) {

    const { profileID } = await params
    const { userId } = await auth()

    const isPublic = profileID === userId

    if(!userId) {
        return // TODO
    }

    await connectDB()
    const allPosts: IPost[] = await getProfilePosts(userId, { beenThere: false }, profileID, true)

    return (
        <Box display="flex" alignItems="center" justifyContent="center" flexDirection="column">
            <PostsList
                beenThere="no"
                initialPosts={allPosts}
                isPublic={isPublic ? "both" : "no"}
                userID={profileID}
            />
        </Box>
    )
}
