"use client";

import { Box, Button, Skeleton } from "@mui/material"
import { NotificationItem } from "./NotificationItem"
import { useNotifications } from "@/context/useNotifsContext"
import NothingToSeeHere from "./NothingToSeeHere"

type Props = {
    onCloseDrawer?: () => void
    isLimit?: boolean
}

export const NotificationsList = ({ onCloseDrawer, isLimit } : Props) => {

    const { notifs, loading } = useNotifications()

    if(loading) {
        return (
            <Box>
                <Skeleton variant="rectangular" width="100%" height={60} sx={{ mb: 1 }} />
                <Skeleton variant="rectangular" width="100%" height={60} sx={{ mb: 1 }} />
                <Skeleton variant="rectangular" width="100%" height={60} sx={{ mb: 1 }} />
                <Skeleton variant="rectangular" width="100%" height={60} sx={{ mb: 1 }} />
                <Skeleton variant="rectangular" width="100%" height={60} sx={{ mb: 1 }} />
                <Skeleton variant="rectangular" width="100%" height={60} sx={{ mb: 1 }} />
            </Box>
        )
    }

  return (
    <Box>

        {notifs.length === 0 && <NothingToSeeHere />}

        {isLimit
            ? notifs.slice(0,5).map(x => (
                <Box mb={1} key={x._id} color="black">
                    <NotificationItem  
                    data={x}
                    onCloseDrawer={onCloseDrawer}
                    />
                </Box>
                ))
            : notifs.map(x => (
                <Box mb={1} key={x._id} color="black">
                    <NotificationItem  
                    data={x}
                    onCloseDrawer={onCloseDrawer}
                    />
                </Box>
                ))
        }

    </Box>
  );
};