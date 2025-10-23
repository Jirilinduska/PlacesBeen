"use client";

import { Box, Button, Typography } from "@mui/material"
import { NotificationItem } from "./NotificationItem"
import { useNotifications } from "@/context/useNotifsContext"
import NothingToSeeHere from "./NothingToSeeHere"

type Props = {
    onCloseDrawer?: () => void
    fetchMoreBtn?: boolean
}

export const NotificationsList = ({ onCloseDrawer, fetchMoreBtn } : Props) => {

    const { notifs, getMore } = useNotifications()

  return (
    <Box>

        {notifs.length === 0 && <NothingToSeeHere />}

        {notifs.map(x => 
            <NotificationItem 
                key={x._id} 
                data={x}
                onCloseDrawer={onCloseDrawer}
            />
        )}
        
        {notifs.length > 0 && fetchMoreBtn &&
        <Box p={2}>
            <Button
                fullWidth
                variant="contained"
                size="small"
                onClick={getMore}
            >
                Show More
            </Button>
        </Box>
        }
    </Box>
  );
};