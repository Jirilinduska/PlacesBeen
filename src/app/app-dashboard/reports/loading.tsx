import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { Box, Skeleton } from "@mui/material"

export default async function AppDashboardReportsPageLoading() {

  return (
    <AppDashboardWrapper>

      <Skeleton variant="text" width={200} sx={{ mb: 4 }} />

      <Box>
        <Box>
            <Skeleton variant="rounded" width="100%" height={70} sx={{ mb: 2 }} />
            <Skeleton variant="rounded" width="100%" height={70} sx={{ mb: 2 }} />
            <Skeleton variant="rounded" width="100%" height={70} sx={{ mb: 2 }} />
            <Skeleton variant="rounded" width="100%" height={70} sx={{ mb: 2 }} />
            <Skeleton variant="rounded" width="100%" height={70} sx={{ mb: 2 }} />
        </Box>

    </Box>

    </AppDashboardWrapper>
  );
}