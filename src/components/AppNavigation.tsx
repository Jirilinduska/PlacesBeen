"use client";

import { Dashboard } from "@mui/icons-material"
import { Badge, BottomNavigation, BottomNavigationAction, Box, IconButton, Typography } from "@mui/material"
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useRouter } from "next/navigation"
import { useAuth } from "@clerk/nextjs"
import AddIcon from '@mui/icons-material/Add';
import { DrawerAddPlace } from "./DrawerAddPlace"
import { useState } from "react"
import { useIsMobile } from "@/hooks/useIsMobile"
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import Link from "next/link"
import { SearchUser } from "./SearchUser"
import NotificationsIcon from '@mui/icons-material/Notifications';

export const AppNavigation = () => {

    const { userId } = useAuth()
    const router = useRouter()
    const isMobile = useIsMobile()

    const [openDrawer, setOpenDrawer] = useState(false)

  return (
    <>

        <DrawerAddPlace 
            open={openDrawer}
            onClose={() => setOpenDrawer(false)}
        />

        <Box display="flex" alignItems="center" gap={{ xs: 1, sm: 2 }} justifyContent="flex-end" width="100%">
            {!isMobile && <SearchUser />}
            {!isMobile && (
                <Link href="/feed" className="flex flex-col items-center gap-1">
                    <DynamicFeedIcon />
                    <Typography fontSize="12px">Feed</Typography>
                </Link>) 
            }
            <IconButton className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => setOpenDrawer(true)} >
                <AddIcon sx={{ color: "white" }} />
                <Typography sx={{ color: "white" }} fontSize="12px">New post</Typography>
            </IconButton>

            <IconButton >
                <Badge badgeContent={4} color="primary">
                    <NotificationsIcon sx={{ color: "white" }} />
                </Badge>
            </IconButton>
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
                        onClick={() => router.push("/")}
                    />

                    <BottomNavigationAction 
                        sx={{ color: "white" }}
                        label="New post" 
                        icon={<AddIcon />} 
                        onClick={() => setOpenDrawer(true)}
                    />

                    <BottomNavigationAction 
                        sx={{ color: "white" }}
                        label="Feed" 
                        icon={<DynamicFeedIcon />} 
                        onClick={() => router.push("/feed")}
                    />
                    
                    <BottomNavigationAction 
                        sx={{ color: "white" }}
                        label="Profile" 
                        icon={<AccountCircleIcon />} 
                        onClick={() => router.push(`/profile/${userId}`)}
                    />
                </BottomNavigation>
            </Box>
        }
    </>
  );
};