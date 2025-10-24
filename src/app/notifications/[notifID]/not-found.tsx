import { NotFound } from "@/components/NotFound"
import { Box } from "@mui/material"


export default function NotFoundNotificationPage() {
  return (
    <Box minHeight="100vh" bgcolor="white" py={10} display="flex" alignItems="center" justifyContent="center" color="black">
        <NotFound 
            message="Notification not found" 
            btnTitle="Home"
            href="/"
            showBtn
        />
    </Box>
  );
}