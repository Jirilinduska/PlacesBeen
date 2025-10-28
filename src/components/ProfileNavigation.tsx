"use client";

import { isContentMine } from "@/helpers/isContentMine"
import { Box, Button, Divider, IconButton, Tab, Tabs, Tooltip } from "@mui/material"
import { usePathname } from "next/navigation"
import SettingsIcon from '@mui/icons-material/Settings';
import Link from "next/link"
import { useIsMobile } from "@/hooks/useIsMobile"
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
    const currentTab = pathname?.split("/").pop() || "" 
    const isMobile = useIsMobile()
    const [viewMode, setViewMode] = useState<ViewMode>("feed")

    const handleToggleViewMode = () => {
        toggleViewMode()
        setViewMode(getViewMode())
    }

    const visitedTab = pathname.includes("been")

    useEffect(() => {
        setViewMode(getViewMode())
    }, [])

    if(pathname.includes("settings") || pathname.includes("stats")) return null
    
  return (
    <Box mb={2}>
        <Box height="100px" display="flex" alignItems="center" justifyContent="space-between">

            <Box p={1} display="flex" justifyContent="space-between" alignItems="center">
                <Tabs
                    value={currentTab === "been" || currentTab === "wants-visit" || currentTab === "saved" ? currentTab : false}
                    textColor="secondary"
                    indicatorColor="secondary"
                >
                    <Tab value="been" label="Been" component={Link} href={`/profile/${profileID}/been`} />
                    <Tab value="wants-visit" label="Wants visit" component={Link} href={`/profile/${profileID}/wants-visit`} />
                    {isContentMine(userID, profileID) && <Tab value="saved" label="Saved" component={Link} href={`/profile/${profileID}/saved`} />}
                </Tabs>
            </Box>

            <Box display="flex" alignItems="center" flexDirection={{ xs: "column", sm: "row" }} gap={{ xs: 0.25, sm: 2 }} px={{ xs: 0.5, sm: 2 }}>

                {visitedTab && 
                    <Tooltip title={viewMode === "feed" ? "Feed" : "Grid"}>
                        <IconButton onClick={handleToggleViewMode}>
                            {viewMode === "feed"
                                ? <DynamicFeedIcon />
                                : <CalendarViewMonthIcon />
                            }
                        </IconButton>
                    </Tooltip>
                }

                {isContentMine(userID, profileID) && isMobile && (
                    <IconButton
                        LinkComponent={Link}
                        href={`/profile/${profileID}/settings`}
                    >
                        <SettingsIcon />
                    </IconButton>
                )}
                {isContentMine(userID, profileID) && !isMobile && (
                    <Button
                        LinkComponent={Link}
                        href={`/profile/${profileID}/settings`}
                        variant="outlined"
                        startIcon={<SettingsIcon />}
                    >
                        Settings
                    </Button>
                )}
            </Box>
        </Box>
        <Divider />
    </Box>
  );
};