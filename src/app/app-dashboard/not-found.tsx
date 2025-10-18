import { NotFound } from "@/components/NotFound"
import { Box } from "@mui/material"


export default function AdminDashboardNotFound() {
  return (
    <Box>
        <NotFound 
            message="Page not found"
            btnTitle="Homepage"
            href="/"
            showBtn
        />
    </Box>
  );
}