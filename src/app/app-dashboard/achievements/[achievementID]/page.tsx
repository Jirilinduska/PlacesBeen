import { AchievementItem } from "@/components/AchievementItem"
import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { UserBadge } from "@/components/UserBadge"
import { AchievementID, IAchievement } from "@/interfaces/interfaces"
import { achievementIcons } from "@/lib/achievement-icons"
import { connectDB } from "@/lib/mongo"
import { Achievement } from "@/models/Achievement"
import { clerkClient } from "@clerk/nextjs/server"
import { Box, Typography } from "@mui/material"
import { redirect } from "next/navigation"


type Props = {
    params: Promise<{ achievementID: AchievementID }>
}

export default async function achievementIDPage({ params } : Props) {
  
    const { achievementID } = await params
    const client = await clerkClient()
    const usersCount = await client.users.getCount()
    await connectDB()
    const achievement = await Achievement.findOne({ code: achievementID }).lean<IAchievement>()
    if(!achievement) {
        redirect(`/app-dashboard/achievements`)
    }
  
    return (
    <AppDashboardWrapper>
         <BreadcrumbsAdminPanel />

         <Box display="flex" flexDirection="column" mt={2}>
            <AchievementItem 
                description={achievement.description}
                emojiIcon={achievementIcons.find(x => x.code === achievementID)?.icon || ""}
                title={achievement.title}
                bgcolor
                subTitle={`Completed ${achievement.completedBy.length}/${usersCount}`}

            />
            
            <Box my={4}>
                <Typography mb={1} fontWeight={600}>Completed by:</Typography>
                {achievement.completedBy.length === 0 && <Typography>No users completed this achievement yet</Typography>}
                {achievement.completedBy.map(u => <UserBadge key={u} userID={u}/>)}
            </Box>
         </Box>

    </AppDashboardWrapper>
  );
}