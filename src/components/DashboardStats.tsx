"use client";

import { Box, Typography } from "@mui/material"
import { useAuth, useUser } from "@clerk/nextjs"
import { StatsItem } from "./StatsItem"

type Props = {
    placesBeen: number | null
    placesWantVisit: number | null
    loading?: boolean
    placesBeenThisYear: number | null
    placesBeenLastYear: number | null
}

export const DashboardStats = ({ placesBeen, placesWantVisit, loading, placesBeenLastYear, placesBeenThisYear } : Props) => {

  const { userId } = useAuth()
  const { user } = useUser()

  const thisYear = new Date().getFullYear()
  const lastYear = new Date().getFullYear() - 1

  return (
    <Box color="black">

      <Typography textAlign="center" mb={2} fontWeight={600}>Welcome back, {user?.username}!</Typography>

      <Box display="flex" flexDirection="column" gap={2}>

        <StatsItem 
          color="green"
          href={`/profile/${userId}/been`}
          mainTitle={placesBeen?.toString() || "0"}
          loading={loading}
          subTitle="Places visited"
          itemWidth="100%"
          imgUrl="/images/red_pin.png"
        />

        <StatsItem 
          color="green"
          href={`/profile/${userId}/been/${thisYear}`}
          mainTitle={placesBeenThisYear?.toString() || "0"}
          subTitle={`Places visited (${thisYear})`}
          loading={loading}
          itemWidth="100%"
          imgUrl="/images/red_pin.png"
        />

        <StatsItem 
          color="green"
          href={`/profile/${userId}/been/${lastYear}`}
          mainTitle={placesBeenLastYear?.toString() || "0"}
          subTitle={`Places visited (${lastYear})`}
          loading={loading}
          itemWidth="100%"
          imgUrl="/images/red_pin.png"
        />

        <StatsItem 
          color="green"
          href={`/profile/${userId}/wants-visit`}
          mainTitle={placesWantVisit?.toString() || "0"}
          loading={loading}
          subTitle="Places to visit"
          itemWidth="100%"
          imgUrl="/images/black_pin.png"
        />

      </Box>

    </Box>
  );
};