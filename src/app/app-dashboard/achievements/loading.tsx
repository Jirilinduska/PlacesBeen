import { AchievementItem } from "@/components/AchievementItem"
import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { Box, Skeleton } from "@mui/material"


export default function AchievementLoading() {
  return (
    <AppDashboardWrapper>
        <Skeleton variant="text" width={200} />
        <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" justifyContent="center" my={4}>
            <AchievementItem description="" emojiIcon="" title="" loading />
            <AchievementItem description="" emojiIcon="" title="" loading />
            <AchievementItem description="" emojiIcon="" title="" loading />
            <AchievementItem description="" emojiIcon="" title="" loading />
            <AchievementItem description="" emojiIcon="" title="" loading />
            <AchievementItem description="" emojiIcon="" title="" loading />
        </Box>
    </AppDashboardWrapper>
  );
}