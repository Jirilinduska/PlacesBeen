"use client"

import { Box } from "@mui/material";
import { useAuth } from "@clerk/nextjs"
import { UserBadge } from "./UserBadge"
import { AppNavigation } from "./AppNavigation"
import { useState } from "react"
import { DrawerUserMenu } from "./DrawerUserMenu"
import MenuIcon from '@mui/icons-material/Menu';
import AppLogo from "./AppLogo"

export const AppBar = () => {

    const { userId, isSignedIn } = useAuth()
    const [openMenu, setOpenMenu] = useState(false)
    const toggleOpen = () => setOpenMenu(prev => !prev)

    if(!isSignedIn) return null

  return (
    <Box
        position="fixed"
        bgcolor="black"
        top={0}
        left={0}
        width="100%"
        height="70px"
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        gap={4}
        px={2}
        zIndex={1000}
    >
        <AppLogo />
        <AppNavigation />

        {userId && 
            <Box onClick={toggleOpen}>
                <Box display={{ xs: "none", sm: "block" }}>
                    <UserBadge hideLink />
                </Box>
                <Box display={{ xs: "block", sm: "none" }}>
                    <MenuIcon fontSize="large" />
                </Box>
            </Box>
        }

        <DrawerUserMenu 
            onClose={toggleOpen}
            open={openMenu}
        />
    </Box>
  );
};
