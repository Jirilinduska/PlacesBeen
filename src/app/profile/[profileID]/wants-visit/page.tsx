import { Box } from "@mui/material"
import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { getProfilePosts } from "@/helpers/getProfilePosts"
import PostsList from "@/components/PostsList"
import { requireAuth } from "@/helpers/requireAuth"

type Props = {
    params: Promise<{ profileID: string }>
}

export default async function PlacesWantsVisitPage({ params }: Props) {

    const { profileID } = await params
    const userId = await requireAuth()
    const isPublic = profileID === userId

    await connectDB()
    const allPosts: IPost[] = await getProfilePosts(userId, { beenThere: false }, profileID, true)

    return (
        <Box display="flex" alignItems="center" justifyContent="center" flexDirection="column">
            <PostsList
                beenThere="no"
                initialPosts={allPosts}
                isPublic={isPublic ? "both" : "no"}
                userID={profileID}
                paddingY={4}
            />
        </Box>
    )
}
