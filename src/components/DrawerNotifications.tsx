"use client";

import { Badge, Box, Button, Divider, Drawer, IconButton, Tooltip, Typography } from "@mui/material"
import CancelIcon from '@mui/icons-material/Cancel';
import { useState } from "react"
import NotificationsIcon from '@mui/icons-material/Notifications'
import { NotificationsList } from "./NotificationsList"
import { useNotifications } from "@/context/useNotifsContext"

export const DrawerNotifications = () => {

    const { unseenCount, notifs } = useNotifications()
    const [open, setOpen] = useState(false)
    const toggleOpen = () => setOpen(prev => !prev)

  return (
    <>

        <IconButton onClick={toggleOpen}>
            <Badge badgeContent={unseenCount} color="primary">
                <NotificationsIcon sx={{ color: "white" }} />
            </Badge>
        </IconButton>
        
        <Drawer anchor="right" open={open} onClose={toggleOpen}>

            <Box width={{ xs: "100vw", sm: 500  }} display="flex" flexDirection="column">

                <Box p={2} display="flex" alignItems="center" justifyContent="space-between">
                    <Typography variant="h6" fontWeight={600}>Notifications</Typography>
                    <Tooltip title="Close">
                        <IconButton onClick={toggleOpen}>
                            <CancelIcon fontSize="medium" sx={{ color: "black" }} />    
                        </IconButton>
                    </Tooltip>
                </Box>

                <Divider sx={{ my: 1 }} />

                <NotificationsList onCloseDrawer={() => setOpen(false)} isLimit />

                {notifs.length > 0 &&
                    <Box p={2}>
                        <Button
                            fullWidth
                            variant="contained"
                            size="small"
                            href="/notifications"
                        >
                            Show More
                        </Button>
                    </Box>
                }
            </Box>

        </Drawer>
    </>
  );
};