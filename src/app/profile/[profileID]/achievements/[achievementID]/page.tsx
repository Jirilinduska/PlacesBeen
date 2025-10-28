import { ModalAchievementAnimation } from "@/components/ModalAchievementAnimation"
import { AchievementID, IAchievement, IUserMongo } from "@/interfaces/interfaces"
import { Achievement } from "@/models/Achievement"
import { UserMongo } from "@/models/UserMongo"
import { Box } from "@mui/material"
import { notFound, redirect } from "next/navigation"

type Props = {
    params: Promise<{ 
        achievementID: AchievementID
        profileID: string
    }>
}

export default async function achievementIDPage({ params } : Props) {
  
    const { achievementID, profileID } = await params
    
    if(!achievementID) {
        redirect(`/profile/${profileID}/achievements`)
    }

    const user = await UserMongo.findOne({ userIDClerk: profileID }).lean<IUserMongo>()
    if(!user) {
        return notFound()
    }

    const globalAch = await Achievement.findOne({ code: achievementID }).lean<IAchievement>()
    if(!globalAch) {
        redirect(`/profile/${profileID}/achievements`)
    }

    const achievement = user.achievements.find((x) => x.code === achievementID)
    if(!achievement) {
        redirect(`/profile/${profileID}/achievements`)
    }

    if(achievement.animationShown) {
        redirect(`/profile/${profileID}/achievements`)
    }
  
return (
    <Box>
        <ModalAchievementAnimation 
            achievementID={achievementID} 
            profileID={profileID} 
            title={globalAch.title}
            desc={globalAch.description}
        />
    </Box>
)
}