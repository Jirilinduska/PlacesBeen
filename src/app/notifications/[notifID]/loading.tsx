import { borderRadius } from "@/constants/constants"
import { Box, Skeleton } from "@mui/material"


export default function LoadingNotificationPage() {
  return (
    <Box minHeight="100vh" bgcolor="white" py={10} display="flex" alignItems="center" justifyContent="center" color="black">
      <Box mx="auto" width={{ xs: "95%", md: "60%" }}>

        <Box boxShadow={3} p={2} mb={4} borderRadius={borderRadius}>

            <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box display="flex" alignItems="center" gap={1}>
                    <Box>
                        <Skeleton variant="rounded" width={50} height={50} />
                    </Box>   
                    <Skeleton variant="text" width={150}/>
                </Box>
                <Box display={{ xs: "none", sm: "block" }}>
                    <Skeleton variant="text" width={90}/>
                </Box>
            </Box>

            <Skeleton variant="text" width="100%" sx={{ mb: 1 }} />
            <Skeleton variant="text" width="100%" sx={{ mb: 1 }} />
            <Skeleton variant="text" width="100%" sx={{ mb: 1 }} />

            <Box mt={2}>
                
                <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Box display={{ xs: "flex", sm: "none" }} justifyContent="end">
                        <Skeleton variant="text" width={90}/>
                    </Box>
                </Box>

            </Box>
        </Box>
      </Box>
    </Box>
  );
}