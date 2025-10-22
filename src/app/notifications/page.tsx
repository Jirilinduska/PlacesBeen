import { NotificationsList } from "@/components/NotificationsList"
import { Box } from "@mui/material"


export default function NotificationsPage() {
  return (
    <Box sx={{ bgcolor: "white", minHeight: "100vh" }}> 
        <Box mx="auto" width={{ xs: "100%", sm: "60%" }} py={16}>
            <NotificationsList fetchMoreBtn />
        </Box>
    </Box>
  );
}