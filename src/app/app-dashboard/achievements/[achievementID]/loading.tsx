import { AchievementItem } from "@/components/AchievementItem"
import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { Box, Skeleton } from "@mui/material"


export default function achievementIDPageLoading() {
  return (
    <AppDashboardWrapper>
        <Skeleton variant="text" width={200} />

        <Box display="flex" flexDirection="column" mt={2}>
            <AchievementItem description="" emojiIcon="" title="" loading />
            
            <Box my={4}>
                <Skeleton variant="text" width={100} sx={{ mb: 1 }} />
                <Skeleton variant="rectangular" width={200} height={30} sx={{ mb: 1 }} />
                <Skeleton variant="rectangular" width={200} height={30} sx={{ mb: 1 }} />
            </Box>
         </Box>
    </AppDashboardWrapper>
  );
}