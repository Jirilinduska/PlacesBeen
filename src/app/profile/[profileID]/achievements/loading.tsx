import { AchievementItem } from "@/components/AchievementItem"
import { Box } from "@mui/material"


export default function ProfileAchievementLoadingPage() {
  return (
    <Box display="flex" alignItems="center" justifyContent="center" flexDirection="column" color="black" p={2}>
        <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" justifyContent="center">
            <AchievementItem description="" emojiIcon="" title="" loading />
            <AchievementItem description="" emojiIcon="" title="" loading />
            <AchievementItem description="" emojiIcon="" title="" loading />
            <AchievementItem description="" emojiIcon="" title="" loading />
            <AchievementItem description="" emojiIcon="" title="" loading />
            <AchievementItem description="" emojiIcon="" title="" loading />
          </Box>
    </Box>
  );
}