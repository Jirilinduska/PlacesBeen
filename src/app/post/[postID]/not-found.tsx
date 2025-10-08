import { NotFound } from "@/components/NotFound"
import { Box } from "@mui/material"


export default function NotFoundPostPage() {


  return (
    <Box bgcolor="white" height="100vh">
        <NotFound message="Post not found" />
    </Box>
  );
}