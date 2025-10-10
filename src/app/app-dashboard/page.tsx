import { Post } from "@/models/Post"
import { Report } from "@/models/Report"
import { clerkClient } from "@clerk/nextjs/server"
import { Box, Button, Divider, Typography } from "@mui/material"
import { ActivityItem } from "@/components/ActivityItem"
import { IActivityWithID } from "@/interfaces/interfaces"
import { Activity } from "@/models/Activity"
import { AppDashboardItem } from "@/components/AppDashboardItem"
import SupervisedUserCircleIcon from '@mui/icons-material/SupervisedUserCircle';
import FeedIcon from '@mui/icons-material/Feed';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { ErrorLog } from "@/models/ErrorLog"
import { Metadata } from "next"
import { StatsItem } from "@/components/StatsItem"

const APP_DASHBOARD = "/app-dashboard"

export const metadata: Metadata = {
  title: "App Dashboard",
}

export default async function AppDashboardPage() {

  const client = await clerkClient()
  const usersCount = await client.users.getCount()
  const postsCount = (await Post.find()).length
  const unresolvedReportsCount = (await Report.find({ isSolved: false })).length
  const unsolvedErrorsCount = (await ErrorLog.find({ isSolved: false })).length

  const activities = await Activity.find().lean<IActivityWithID[]>().limit(3).sort({ createdAt: -1 })
  const activitiesPlain = activities.map(x => ({
    ...x,
    _id: x._id.toString(),
}))


  return (
    <AppDashboardWrapper>

      <Typography mb={2} variant="h6" fontWeight={600}>App stats</Typography>

      <Box display="flex" alignItems="center" justifyContent={{ xs: "center", md: "start" }} gap={2} flexWrap="wrap">

        <StatsItem
          color="blue"
          icon={<SupervisedUserCircleIcon />}
          mainTitle={usersCount.toString()}
          subTitle="Users"
          href={`${APP_DASHBOARD}/users`}
        />

        <StatsItem
          color="cyan"
          icon={<FeedIcon />}
          mainTitle={postsCount.toString()}
          subTitle="Posts"
          href={`${APP_DASHBOARD}/posts`}
        />

        <StatsItem
          color="orange"
          icon={<ErrorOutlineIcon />}
          mainTitle={unresolvedReportsCount.toString()}
          subTitle="New reports"
          href={`${APP_DASHBOARD}/reports`}
        />

        <StatsItem
          color="red"
          icon={<ErrorOutlineIcon />}
          mainTitle={unsolvedErrorsCount.toString()}
          subTitle="New errors"
          href={`${APP_DASHBOARD}/errors`}
        />
      
      </Box>

      <Divider sx={{ my: 4  }}/>

      <Typography mb={2} variant="h6" fontWeight={600}>Recently:</Typography>

      <Box>
        {activitiesPlain.map((x: IActivityWithID) => <ActivityItem key={x._id} data={x} /> )}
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