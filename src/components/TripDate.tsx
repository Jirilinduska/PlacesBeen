import { Box, Typography } from "@mui/material"
import EventIcon from '@mui/icons-material/Event';


export const TripDate = ({ tripDate } : { tripDate: Date }) => {
  const date = new Date(tripDate)
  return (
    <Box display="flex" alignItems="center" mt={1}>
        <EventIcon fontSize="small"/>
        <Typography fontSize="12px">Trip date: {date.toLocaleDateString()}</Typography>
  </Box>
  );
};