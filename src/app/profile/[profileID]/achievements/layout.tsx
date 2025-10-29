import { requireAuth } from "@/helpers/requireAuth"
import { IAchievement } from "@/interfaces/interfaces"
import { achievementIcons } from "@/lib/achievement-icons"
import { connectDB } from "@/lib/mongo"
import { Achievement } from "@/models/Achievement"
import { Box } from "@mui/material"
import { AchievementItem } from "@/components/AchievementItem"

export default async function AchievementsLayout({ children } : { children: React.ReactNode }) {

    const userId = await requireAuth()
    await connectDB()
    const globalAchievements = await Achievement.find().lean<IAchievement[]>()

    globalAchievements.sort((a, b) => {
      const aCompleted = a.completedBy.includes(userId)
      const bCompleted = b.completedBy.includes(userId)
      return (aCompleted === bCompleted) ? 0 : aCompleted ? -1 : 1
    })

  return (
    <Box display="flex" alignItems="center" justifyContent="center" flexDirection="column" color="black" p={2}>

        <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" justifyContent="center">
            {globalAchievements.map((x: IAchievement) => {
                const emojiIcon = achievementIcons.find(y => y.code === x.code)?.icon || ""
                return (
                    <AchievementItem 
                        key={x._id} 
                        description={x.description} 
                        emojiIcon={emojiIcon} 
                        title={x.title}
                        bgcolor={x.completedBy.includes(userId)}
                        showCompletedIcon={x.completedBy.includes(userId)}
                    />
                )
            })}
          </Box>

          <>{children}</>

    </Box>
  );
}