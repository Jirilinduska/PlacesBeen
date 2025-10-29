import { Box } from "@mui/material"
import { clerkClient } from "@clerk/nextjs/server"
import { ProfileNavigation } from "@/components/ProfileNavigation"
import { getProfileBackgrounds, getUserFromMongo } from "@/app/actions"
import { ProfileHeader } from "@/components/ProfileHeader"
import { requireAuth } from "@/helpers/requireAuth"
import { notFound } from "next/navigation"
import { Metadata } from "next"

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { profileID } = await params
    try {
      const client = await clerkClient()
      const user = await client.users.getUser(profileID)
  
      const username = user.username  || profileID
  
      return {
        title: `@${username}`,
      }
    } catch {
      return {
        title: "User not found",
      }
    }
}

type Props = {
    children: React.ReactNode
    params: Promise<{ profileID: string }>
}

export default async function ProfileLayout({ children, params } : Props) {

    const { profileID } = await params
    const userId = await requireAuth()

    let bgImages: string[] = []
    let userProfileBG: string = ""

    let user
    try {
        const client = await clerkClient()
        user = await client.users.getUser(profileID)
    } catch (error) {
        return notFound()
    }


    const userMongoResult = await getUserFromMongo(profileID)
    if(userMongoResult.success) {
        userProfileBG = userMongoResult.profileBG
    }

    const result = await getProfileBackgrounds()
    if(result.success) {
        bgImages = result.images
    }

    const userData = {
        username: user.username,
        imageUrl: user.imageUrl,
        bgImg: userProfileBG,
    }

    return (
        <Box bgcolor="white" minHeight="100vh" pb={20}>

            <ProfileHeader 
                backgroundImg={userData.bgImg}
                profileID={profileID}
                profileImg={userData.imageUrl}
                userID={userId}
                username={userData.username || ""}
                appBgImages={bgImages}
            />

            <ProfileNavigation 
                profileID={profileID}
                userID={userId}
            />

        <>{children}</>

    </Box>
    )
}