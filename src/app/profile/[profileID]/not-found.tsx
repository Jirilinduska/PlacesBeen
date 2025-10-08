import { Box } from "@mui/material"
import { NotFound } from "@/components/NotFound"

// TODO - Opravit

export default function ProfileNotFound() {

    return (
        <Box bgcolor="white" height="100vh">
            <NotFound message="User not found" />
        </Box>
    )
}