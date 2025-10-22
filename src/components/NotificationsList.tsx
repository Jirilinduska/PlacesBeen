"use client";

import { Box, Button } from "@mui/material"
import { NotificationItem } from "./NotificationItem"
import { useNotifications } from "@/hooks/useNotifications"

type Props = {
    onCloseDrawer?: () => void
    fetchMoreBtn?: boolean
}

export const NotificationsList = ({ onCloseDrawer, fetchMoreBtn } : Props) => {

    const { notifs, getMoreNotifs } = useNotifications()

  return (
    <Box>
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
                onClick={getMoreNotifs}
            >
                Show More
            </Button>
        </Box>
        }
    </Box>
  );
};