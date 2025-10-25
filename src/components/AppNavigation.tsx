"use client";

import { Dashboard } from "@mui/icons-material"
import { BottomNavigation, BottomNavigationAction, Box, Typography } from "@mui/material"
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useRouter } from "next/navigation"
import { useAuth } from "@clerk/nextjs"
import { useIsMobile } from "@/hooks/useIsMobile"
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import Link from "next/link"
import { SearchUser } from "./SearchUser"
import { DrawerNotifications } from "./DrawerNotifications"
import { DrawerCreatePost } from "./DrawerCreatePost"

export const AppNavigation = () => {

    const { userId } = useAuth()
    const router = useRouter()
    const isMobile = useIsMobile()

  return (
    <>

        <Box display="flex" alignItems="center" gap={0.25} justifyContent="flex-end" width="100%">
            {!isMobile && <SearchUser />}
            {!isMobile && (
                <Link href="/feed" className="flex flex-col items-center gap-1">
                    <DynamicFeedIcon />
                    <Typography fontSize="12px">Feed</Typography>
                </Link>) 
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
                        onClick={() => router.push("/")}
                    />

                    {/* <BottomNavigationAction 
                        sx={{ color: "white" }}
                        label="New post" 
                        icon={<AddIcon />} 
                        // onClick={() => setOpenDrawerAddPlace(true)}
                    >
                        <DrawerCreatePost />
                    </BottomNavigationAction> */}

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