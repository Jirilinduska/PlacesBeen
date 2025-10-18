import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { Skeleton } from "@mui/material"

export default async function AppSettingsPageLoading() {

  return (
    <AppDashboardWrapper>
        <Skeleton variant="text" width={200} sx={{ mb: 4 }} />
        <Skeleton variant="rectangular" width="100%" height={50} sx={{ mb: 4 }} />
        <Skeleton variant="rectangular" width="100%" height={50} sx={{ mb: 4 }} />
    </AppDashboardWrapper>
  );
}