import { Box, Button, Divider, Typography } from "@mui/material"
import { ActivityItem } from "@/components/ActivityItem"
import { AppDashboardData, IActivityWithID } from "@/interfaces/interfaces"
import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { Metadata } from "next"
import { getAppDashobardData } from "../actions"
import { notFound } from "next/navigation"
import { AppDashboardStats } from "@/components/AppDashboardStats"
import { AppDashboardStatsCloudinary } from "@/components/AppDashboardStatsCloudinary"
import { AppDashboardStatsMongo } from "@/components/AppDashboardStatsMongo"

const APP_DASHBOARD = "/app-dashboard"

export const metadata: Metadata = {
  title: "App Dashboard",
}

export default async function AppDashboardPage() {

  let dashboardData: AppDashboardData = {
    usersCount: 0,
    postsCount: 0,
    unresolvedReportsCount: 0,
    unsolvedErrorsCount: 0,
    activities: [],
    cloudinaryImagesCount: 0,
    cloudinaryUsedGB: "",
    cloudinarLimitGB: "",
    cloudinaryUsedPercent: "",
    mongoCollectionsCount: 0,
    mongoDocumentsCount: 0,
    mongoPercentUsed: "",
    mongoStatus: false
  }

  const result = await getAppDashobardData()
  if (result.success) {
    dashboardData = result.data
  } else {
    return notFound()
  }


  return (
    <AppDashboardWrapper>

      <Typography mb={2} variant="h6" fontWeight={600}>App dashboard</Typography>

      <AppDashboardStats
          postsCount={dashboardData.postsCount}
          unresolvedReportsCount={dashboardData.unresolvedReportsCount}
          unsolvedErrorsCount={dashboardData.unsolvedErrorsCount}
          usersCount={dashboardData.usersCount}
      />

      <Divider sx={{ mt: 4, mb: 2 }}/>

      <Typography mb={2} variant="h6" fontWeight={600}>Cloudinary</Typography>

      <AppDashboardStatsCloudinary
        imagesCount={dashboardData.cloudinaryImagesCount}
        usedGB={dashboardData.cloudinaryUsedGB}
        limitGB={dashboardData.cloudinarLimitGB}
        percentUsed={dashboardData.cloudinaryUsedPercent}
      />

      <Divider sx={{ mt: 4, mb: 2 }}/>

      <Typography mb={2} variant="h6" fontWeight={600}>Mongo Database</Typography>

      <AppDashboardStatsMongo
        collectionsCount={dashboardData.mongoCollectionsCount}
        dbStatus={dashboardData.mongoStatus}
        documentsCount={dashboardData.mongoDocumentsCount}
        percentUsed={dashboardData.mongoPercentUsed}
      />

      <Divider sx={{ mt: 4, mb: 2 }}/>

      <Typography mb={2} variant="h6" fontWeight={600}>Recently:</Typography>

      <Box>
        {dashboardData.activities.map((x: IActivityWithID) => <ActivityItem key={x._id} data={x} /> )}
        <Button
          sx={{ mt: 2 }}
          href={`${APP_DASHBOARD}/activity`}
          variant="contained"
          size="small"
        >
          Show more
        </Button>
      </Box>
    

    </AppDashboardWrapper>
  );
}