"use client";

import { Dashboard } from "@mui/icons-material"
import { BottomNavigation, BottomNavigationAction, Box, IconButton, Tooltip } from "@mui/material"
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useAuth } from "@clerk/nextjs"
import { useIsMobile } from "@/hooks/useIsMobile"
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import Link from "next/link"
import { SearchUser } from "./SearchUser"
import { DrawerNotifications } from "./DrawerNotifications"
import { DrawerCreatePost } from "./DrawerCreatePost"

export const AppNavigation = () => {

    const { userId } = useAuth()
    const isMobile = useIsMobile()

  return (
    <>

        <Box display="flex" alignItems="center" gap={2} justifyContent="flex-end" width="100%">
            {!isMobile && <SearchUser />}
            {!isMobile && (
                <Tooltip title="Feed">
                    <IconButton
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            bgcolor: "#f3f4f6",
                            color: "#333",
                            "&:hover": {
                                bgcolor: "#e5e7eb"
                            },
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}
                        LinkComponent={Link}
                        href="/feed"
                    >
                        <DynamicFeedIcon />
                    </IconButton>
                </Tooltip>
                ) 
            }
            <DrawerCreatePost />

            <DrawerNotifications />
        </Box>

        {isMobile && 
            <Box position="fixed" bottom={0} left={0} width="100%">



                <BottomNavigation
                    showLabels
                    sx={{ bgcolor: "black" }}
                >
                    <BottomNavigationAction 
                        sx={{ color: "white" }}
                        label="Dashboard" 
                        icon={<Dashboard />} 
                        LinkComponent={Link}
                        href="/"
                    />

                    <BottomNavigationAction 
                        sx={{ color: "white" }}
                        label="Feed" 
                        icon={<DynamicFeedIcon />} 
                        LinkComponent={Link}
                        href="/feed"
                    />
                    
                    <BottomNavigationAction 
                        sx={{ color: "white" }}
                        label="Profile" 
                        icon={<AccountCircleIcon />} 
                        LinkComponent={Link}
                        href={`/profile/${userId}`}
                    />
                </BottomNavigation>
            </Box>
        }
    </>
  );
};