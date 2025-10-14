import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { StatsItem } from "@/components/StatsItem"
import { Box, Divider, Skeleton, Typography } from "@mui/material"

export default async function AppDashboardPageLoading() {

  return (
    <AppDashboardWrapper>

      <Typography mb={2} variant="h6" fontWeight={600}>App dashboard</Typography>

      <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
        <StatsItem color="blue" loading/>
        <StatsItem color="cyan" loading/>
        <StatsItem color="orange" loading/>
        <StatsItem color="red" loading/>
      </Box>

      <Divider sx={{ mt: 4, mb: 2 }}/>
      <Typography mb={2} variant="h6" fontWeight={600}>Cloudinary</Typography>

      <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
        <StatsItem color="cloudinary" loading/>
        <StatsItem color="cloudinary" loading/>
        <StatsItem color="cloudinary" loading/>
        <StatsItem color="cloudinary" loading/>
      </Box>

      <Divider sx={{ mt: 4, mb: 2 }}/>
      <Typography mb={2} variant="h6" fontWeight={600}>Mongo Database</Typography>

      <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
        <StatsItem color="mongoDB" loading/>
        <StatsItem color="mongoDB" loading/>
        <StatsItem color="mongoDB" loading/>
        <StatsItem color="mongoDB" loading/>
      </Box>

      <Typography mb={2} variant="h6" fontWeight={600}>Recently</Typography>

      <Skeleton variant="rectangular" width={600} height={30} sx={{ mb: 1 }} />
      <Skeleton variant="rectangular" width={600} height={30} sx={{ mb: 1 }} />
      <Skeleton variant="rectangular" width={600} height={30} sx={{ mb: 1 }} />
      <Skeleton variant="rectangular" width={600} height={30} sx={{ mb: 1 }} />
      <Skeleton variant="rectangular" width={600} height={30} sx={{ mb: 1 }} />

    </AppDashboardWrapper>
  );
}