import { Box, Button, Typography } from "@mui/material"
import PlaceIcon from '@mui/icons-material/Place';
import { TripDate } from "./TripDate"
import { ButtonOpenInNewTab } from "./ButtonOpenInNewTab"
import { ButtonMarkAsVisited } from "./ButtonMarkAsVisited"
import { useAuth } from "@clerk/nextjs"


type Props = {
    beenThere: boolean
    placeName: string
    imageUrl: string | null
    tripDate: Date | null
    postID: string
}

export const MapPlacePopup = ({ beenThere, placeName, imageUrl, tripDate, postID } : Props) => {

  const { userId } = useAuth() // TODO nebude zlobit?

    if(!beenThere && userId) {
        return (
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box display="flex" alignItems="center" gap={0.5}>
                <PlaceIcon fontSize="small" /> 
                <Typography fontSize={12} fontWeight={600}>{placeName}</Typography>
              </Box>
              <ButtonMarkAsVisited postID={postID} postCreatedBy={userId} />
            </Box>
        )
    }

  return (
      <Box display="flex" gap={1} alignItems="center">

        <Box>
          <Box height="100%" width={100}>
            <img src={imageUrl ? imageUrl : "/images/fallback.png"} alt={placeName} className="w-[100px] h-[100px] rounded-full" />
          </Box>
        </Box>

        <Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            <PlaceIcon fontSize="small" /> 
            <Typography fontSize={12} fontWeight={600}>{placeName}</Typography>
          </Box>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            {tripDate && <TripDate tripDate={tripDate}/>}
            <ButtonOpenInNewTab href={`/post/${postID}`} title="Show post" />
          </Box>
        </Box>
      </Box>
  )
}