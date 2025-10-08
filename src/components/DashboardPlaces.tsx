"use client"

import { DashboardValues, IPinsWithPopup } from "@/interfaces/interfaces"
import { Box, Skeleton, Typography } from "@mui/material"
import { DashboardItem } from "./DashboardItem"
import { useState } from "react"

type Props = {
    loading?: boolean
    pinsOnMap: IPinsWithPopup[]
    dashboardValue: DashboardValues
    onTitleClick:(item: IPinsWithPopup) => void
    handleResetFilter: (stateValue: DashboardValues) => void
    stateValue: DashboardValues
}

export const DashboardPlaces = ({ loading, pinsOnMap, dashboardValue, onTitleClick, handleResetFilter, stateValue } : Props) => {

    const [selected, setSelected] = useState("")

    const handleSelected = (itemID: string) => {
      setSelected(itemID)
    }

    if(loading) {
      return (
        <Box color="black">
          <Skeleton variant="text" sx={{ fontSize: 20, mb: 1 }} />
          <Skeleton variant="text" sx={{ fontSize: 20, mb: 1 }} />
          <Skeleton variant="text" sx={{ fontSize: 20, mb: 1 }} />
          <Skeleton variant="text" sx={{ fontSize: 20, mb: 1 }} />
        </Box>
      )
    }
  
    return (
      <Box color="black">
  
        <Typography textAlign="center" mb={2} fontWeight={600}>
          {dashboardValue === "_visited_" && "Visited places"}
          {dashboardValue === "_want_visit_" && "Places to visit"}
        </Typography>

        <Typography textAlign="center">
          {pinsOnMap.length === 0 
              && dashboardValue === "_visited_" ? "No visited places"
              : dashboardValue === "_want_visit_" && "No places to visit"
          }
        </Typography>

        <Box 
          overflow="auto" 
          maxHeight={{ xs: "180px", lg: "500px" }}
          paddingRight={{ xs: 0, lg: "8px" }}
        >
          {pinsOnMap.map(x => 
              <DashboardItem 
                key={x._id}
                title={x.placeTitle}
                href={`/post/${x._id}`}
                pinColor={dashboardValue === "_visited_" ? "red" : "black"}
                openButtonTitle="Show this post"
                onTitleClick={() => onTitleClick(x)}
                wantClick
                handleSelected={handleSelected}
                selected={selected}
                itemID={x._id}
                handleResetFilter={handleResetFilter}
                stateValue={stateValue}
              />
          )}
        </Box>
  
      </Box>
    );
  };