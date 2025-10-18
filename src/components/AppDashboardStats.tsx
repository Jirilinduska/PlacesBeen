import { Box } from "@mui/material"
import { StatsItem } from "./StatsItem"
import SupervisedUserCircleIcon from '@mui/icons-material/SupervisedUserCircle';
import FeedIcon from '@mui/icons-material/Feed';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';

const APP_DASHBOARD = "/app-dashboard"

type Props = {
    usersCount: number
    postsCount: number
    unresolvedReportsCount: number
    unsolvedErrorsCount: number
}

export const AppDashboardStats = ({ usersCount, postsCount, unresolvedReportsCount, unsolvedErrorsCount } : Props) => {
  return (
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
            icon={<ReportProblemIcon />}
            mainTitle={unresolvedReportsCount.toString()}
            subTitle="New reports"
            href={`${APP_DASHBOARD}/reports`}
            highlighted={unresolvedReportsCount > 0}
        />

        <StatsItem
            color="red"
            icon={<ErrorOutlineIcon />}
            mainTitle={unsolvedErrorsCount.toString()}
            subTitle="New errors"
            href={`${APP_DASHBOARD}/errors`}
            highlighted={unsolvedErrorsCount > 0}
        />
  
  </Box>
  );
};