import { StatsItem } from "@/components/StatsItem"
import { Box, Typography } from "@mui/material"
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import PushPinIcon from '@mui/icons-material/PushPin';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';


export default function ProfileStatsLoading() {
  return (
    <Box display="flex" alignItems="center" justifyContent="center" flexDirection="column" color="black" p={2}>

        <Typography variant="h6" fontWeight={600}>Profile Stats</Typography>

        <Box my={4}>

          <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
            <StatsItem 
              icon={<CalendarMonthIcon />}
              loading
              color="blue"
            />
            <StatsItem 
              icon={<AccessTimeIcon />}
              loading
              color="cyan"
            />
          </Box>

          <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
            <StatsItem 
              icon={<DynamicFeedIcon />}
              loading
              color="green"
            />
            <StatsItem 
              icon={<EmojiEventsIcon />}
              loading
              color="lime"
            />
          </Box>

          <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
            <StatsItem 
              icon={<PushPinIcon />}
              loading
              color="orange"
            />
            <StatsItem 
              icon={<LocationPinIcon />}
              loading
              color="pink"
            />
          </Box>
        </Box>
    </Box>
  );
}