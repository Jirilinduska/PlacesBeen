import { Box, Typography } from "@mui/material"
import EventIcon from '@mui/icons-material/Event';


export const TripDate = ({ tripDate } : { tripDate: Date }) => {
  const date = new Date(tripDate)
  return (
    <Box display="flex" alignItems="center" gap={0.5}>
        <EventIcon sx={{ fontSize: "14px" }}/>
        <Typography fontSize="12px">{date.toLocaleDateString()}</Typography>
    </Box>
  );
};