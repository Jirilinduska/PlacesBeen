import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { StatsItem } from "@/components/StatsItem"
import { Box, Skeleton, Typography } from "@mui/material"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Users",
}

export default function AppDashboardPostsPageLoading() {
  return (
    <AppDashboardWrapper>
        <Skeleton variant="text" width={200} sx={{ mb: 2 }} />

        <Box display="flex" alignItems="center" justifyContent={{ xs: "center", md: "start" }} gap={2} flexWrap="wrap" my={4}>
            <StatsItem
                color="orange"
                loading
            />
            <StatsItem
                color="green"
                loading
            />
            <StatsItem
                color="red"
                loading
            />
        </Box>

        
        <Box px={2} py={4} display="flex" alignItems="center" justifyContent="space-between" gap={2} position="sticky" top={70} bgcolor="white">
          
          <Skeleton variant="rounded" width="100%" height={40} />
          <Skeleton variant="rounded" width="100%" height={40} />
          <Skeleton variant="rounded" width="100%" height={40} />

        </Box>


    </AppDashboardWrapper>
  );
}