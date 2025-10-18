import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { StatsItem } from "@/components/StatsItem"
import { clerkClient } from "@clerk/nextjs/server"
import { Box } from "@mui/material"
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import FiberNewIcon from '@mui/icons-material/FiberNew';
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Achievements",
  }

export default async function AchievementsPage() {

    const client = await clerkClient()
    const usersCount = await client.users.getCount()

  return (
    <AppDashboardWrapper>
        <BreadcrumbsAdminPanel/>

        <Box>
            <StatsItem
                color="purple"
                icon={<FiberNewIcon />}
                mainTitle="Welcome"
                subTitle={`xyz/${usersCount} achieved`}
            />
            <StatsItem
                color="purple"
                icon={<EmojiEventsIcon />}
                mainTitle="First Post"
                subTitle={`xyz/${usersCount} achieved`}
            />
        </Box>

    </AppDashboardWrapper>
  );
}