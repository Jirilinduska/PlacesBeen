import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { StatsItem } from "@/components/StatsItem"
import { Box, Divider, Skeleton } from "@mui/material"

export default async function AppDashboardUserIDPageLoading() {

 
  return (
    <AppDashboardWrapper>

        <Skeleton variant="text" width={340} />

        <Box display="flex" alignItems="center" mb={2}>
          <Box display="flex" gap={2} alignItems="center">
            <Skeleton width={80} height={80} variant="circular"/>
            <Skeleton width={100} height={30} variant="text"/>
          </Box>
      </Box>

      <Box mb={4} display="flex" alignItems="center" gap={2}>
        <StatsItem color="red" loading itemWidth="350px" />
      </Box>

      <Box mb={4}>

        <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
          <StatsItem color="green" loading />
          <StatsItem color="teal" loading />
        </Box>

        <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
          <StatsItem color="orange" loading />
          <StatsItem color="purple" loading />
        </Box>

        <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
          <StatsItem color="blue" loading />
          <StatsItem color="cyan" loading />
        </Box>

      </Box>

      <Divider sx={{ my: 2 }}/>

      <Box display="flex" alignItems="center" gap={1}>
        <Skeleton width={40} height={40} variant="circular"/>
        <Skeleton width={40} height={40} variant="circular"/>
        <Skeleton width={40} height={40} variant="circular"/>
        <Skeleton width={40} height={40} variant="circular"/>
        <Skeleton width={40} height={40} variant="circular"/>
      </Box>
    </AppDashboardWrapper>
  );
}