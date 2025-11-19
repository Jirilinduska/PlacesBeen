import { Box } from "@mui/material"
import { NotFound } from "@/components/NotFound"

export default function ProfileNotFound() {

    return (
        <Box bgcolor="white" height="100vh">
            <NotFound message="User not found" />
        </Box>
    )
}