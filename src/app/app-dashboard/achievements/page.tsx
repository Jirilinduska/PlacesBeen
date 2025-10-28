import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { clerkClient } from "@clerk/nextjs/server"
import { Box } from "@mui/material"
import { Metadata } from "next"
import { connectDB } from "@/lib/mongo"
import { Achievement } from "@/models/Achievement"
import { IAchievement } from "@/interfaces/interfaces"
import { achievementIcons } from "@/lib/achievement-icons"
import { AchievementItem } from "@/components/AchievementItem"
import Link from "next/link"

export const metadata: Metadata = {
    title: "Achievements",
  }

export default async function AchievementsPage() {

  // TODO - helper
    const client = await clerkClient()
    const usersCount = await client.users.getCount()
    await connectDB()
    const globalAchievements = await Achievement.find()

  return (
    <AppDashboardWrapper>
        <BreadcrumbsAdminPanel/>

        <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" justifyContent="center" my={4}>
          {globalAchievements.map((x: IAchievement) => {
            const emojiIcon = achievementIcons.find(y => y.code === x.code)?.icon || ""
              return (
                <Link key={x._id} href={`/app-dashboard/achievements/${x.code}`}>
                    <AchievementItem 
                    description={x.description} 
                    emojiIcon={emojiIcon} 
                    title={x.title}
                    bgcolor
                    subTitle={`Completed ${x.completedBy.length}/${usersCount}`}
                  />
                </Link>
              )
            })}
        </Box>

    </AppDashboardWrapper>
  );
}