import { Box, Button, Typography } from "@mui/material"
import ErrorIcon from '@mui/icons-material/Error';
import { borderRadius } from "@/constants/constants"

type Props = {
    message: string
    showBtn?: boolean
    href?: string
    btnTitle?: string
}

// message: Error log with this ID was not found.

{/* <NotFound 
message="Error log with this ID was not found." 
showBtn
href="/app-dashboard/errors"
btnTitle="Go to error list"
/> */}

export const NotFound = ({ message, showBtn, href, btnTitle } : Props) => {
  return (
    <Box 
        display="flex" 
        alignItems="center" 
        justifyContent="center" 
        height="100%" 
        color="black"
    >
        <Box 
            display="flex" 
            flexDirection="column" 
            gap={2}
            boxShadow={3}
            borderRadius={borderRadius}
            p={4}
        >
            <Box display="flex" alignItems="center" gap={2}>
                <ErrorIcon color="error" fontSize="large" />
                <Typography variant="h6" fontWeight={600}>{message}</Typography>
            </Box>
            {showBtn &&
                <Button
                    href={href}
                    size="small"
                >
                    {btnTitle}
                </Button>
            }
        </Box>
    </Box>
  );
}