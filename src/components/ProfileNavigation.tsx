"use client";

import { isContentMine } from "@/helpers/isContentMine"
import { Box, Divider, IconButton, Tab, Tabs, Tooltip } from "@mui/material"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { ViewMode, getViewMode, toggleViewMode } from "@/helpers/profileViewMode"
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import CalendarViewMonthIcon from '@mui/icons-material/CalendarViewMonth';
import { useEffect, useState } from "react"

type Props = {
  profileID: string
  userID: string
}

export const ProfileNavigation = ({ profileID, userID } : Props) => {

    const pathname = usePathname()
    const [viewMode, setViewMode] = useState<ViewMode>("feed")
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        setViewMode(getViewMode())
    }, [])
    
    if (!mounted) return null

    const handleToggleViewMode = () => {
        toggleViewMode()
        setViewMode(getViewMode())
    }

    const visitedTab = pathname.includes("been")

    const tabSegment = pathname.split("/").pop() || ""
    const tabsValue = ["been","wants-visit","saved","tagged","stats", "achievements"].includes(tabSegment)
    ? tabSegment
    : pathname.startsWith(`/profile/${profileID}/settings`) 
        ? "setting" 
        : false


  return (
    <Box mb={2}>
      <Box height="100px" display="flex" alignItems="center" justifyContent="space-between" gap={2}>

        <Box
          p={1}
          display="flex"
          alignItems="center"
          sx={{ flex: 1, minWidth: 0, color: "black" }}
        >
          <Tabs
            value={tabsValue}
            textColor="inherit"
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
                minWidth: 0,
                    '& .MuiTabs-indicator': {
                    backgroundColor: '#ed6c02',
                },
                '& .MuiTabScrollButton-root': {
                  color: 'black',
                  '&:hover': {
                    color: 'black',
                  },
                  '&.Mui-disabled': {
                    opacity: 0.3,
                  },
                },
              }}
          >
            <Tab value="been" label="Been" component={Link} href={`/profile/${profileID}/been`} />
            <Tab value="wants-visit" label="Wants visit" component={Link} href={`/profile/${profileID}/wants-visit`} />
            <Tab value="tagged" label="Tagged" component={Link} href={`/profile/${profileID}/tagged`} />
            {isContentMine(userID, profileID) && <Tab value="saved" label="Saved" component={Link} href={`/profile/${profileID}/saved`} />}
            {isContentMine(userID, profileID) && <Tab value="achievements" label="Achievements" component={Link} href={`/profile/${profileID}/achievements`} />}
            <Tab value="stats" label="Stats" component={Link} href={`/profile/${profileID}/stats`} />
            {isContentMine(userID, profileID) && <Tab value="setting" label="Settings" component={Link} href={`/profile/${profileID}/settings`} />}
          </Tabs>
        </Box>

        <Box
          display="flex"
          alignItems="center"
          flexDirection={{ xs: "column", sm: "row" }}
          gap={{ xs: 0.25, sm: 2 }}
          px={{ xs: 0.5, sm: 2 }}
          sx={{ flexShrink: 0 }}
        >
          {visitedTab && (
            <Tooltip title={viewMode === "feed" ? "Feed" : "Grid"}>
              <IconButton onClick={handleToggleViewMode}>
                {viewMode === "feed" ? <DynamicFeedIcon /> : <CalendarViewMonthIcon />}
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </Box>

      <Divider />
    </Box>
  )
}