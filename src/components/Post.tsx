"use client";

import { IPost } from "@/interfaces/interfaces"
import { Box, Typography } from "@mui/material"
import { borderRadius } from "@/constants/constants"
import { PostImages } from "./PostImages"
import { Emoji } from "./Emoji"
import { PostHeader } from "./PostHeader"
import { useState } from "react"
import { deletePost } from "@/app/actions"
import { useSnackbar } from "notistack"
import { TripDate } from "./TripDate"
import { Stars } from "./Stars"
import { EllipsisText } from "./EllipsisText"
import { PostLocation } from "./PostLocation"
import { UserBadge } from "./UserBadge"

type Props = {
  data: IPost
  fullWidth?: boolean
}

export const Post = ({ data, fullWidth } : Props) => {
  const { enqueueSnackbar } = useSnackbar()
  const [isDeleted, setIsDeleted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleDeletePost = async() => {
    setLoading(true )
    const res = await deletePost(data._id)
    if(res.success) {
      enqueueSnackbar("Post deleted", { variant: "success" })
      setIsDeleted(true)
    } else {
      enqueueSnackbar(res.errMsg, { variant: "error" })
    }
    setLoading(false)
  }

  if(isDeleted) return null

//   return (
//     <Box 
//       boxShadow={3} 
//       borderRadius={borderRadius} 
//       color="black" 
//       mb={2} 
//       display="flex"
//       gap={1}
//       height="250px"
//       width={fullWidth ? "100%" : { xs: "95%", md: "85%", lg: "65%" }}
//   >

//     <Box 
//         height="100%" 
//         width={{ xs: "40%", sm: "25%" }}
//         overflow="hidden"
//         sx={{ 
//             borderTopLeftRadius: borderRadius,
//             borderBottomLeftRadius: borderRadius
//         }}
//     >
//         <img
//           src={data.images[0]}
//           alt={"čau"}
//           style={{
//             width: "100%",
//             height: "100%",
//             objectFit: data.images.length > 0 ? "cover" : "contain",
//             display: "block",
//           }}
//         />  
//     </Box>

//     <Box p={{ xs: 0.5, sm: 2 }} width={{ xs: "60%", sm: "75%" }} >

//       <Box fontWeight={600} width="100%">
//           <EllipsisText 
//             textValue={data.placeTitle}
//             fontBold
//             maxWidth={{ xs: "100%" }}
//           />
//       </Box>

//       <Box display="flex" alignItems={{ xs: "start", sm: "center" }} justifyContent="space-between" flexDirection={{ xs: "column", sm: "row" }} gap={{ xs: 0.5, sm: 1 }}>
//         <UserBadge userID={data.userID} />
//         <PostLocation
//           countryCode={data.country_code}
//           county={data.county}
//           lat={data.lat}
//           lon={data.lon}
//           municipality={data.municipality}
//           placeName={data.placeName}
//         />
//       </Box>

//       {data.beenThere && 
//           <Box> 
//             <TripDate tripDate={data.tripDate}/>
//           </Box>
//       }



//     </Box>


// </Box>
//   )

  return (
      <Box  
        boxShadow={3}
        width={fullWidth ? "100%" : { xs: "95%", md: "75%", lg: "50%" }}
        mb={4}
        p={0}
        borderRadius={borderRadius}
        color="black"
      >
        <Box p={1}>
          <PostHeader
            data={data} 
            onDelete={handleDeletePost}
            loading={loading}
          />
        </Box>

        {data.beenThere && 
          <Box px={2}> 
            <TripDate tripDate={data.tripDate}/>
          </Box>
        }

        <Box px={2} my={1} fontWeight={600} width="100%">
          <EllipsisText 
            textValue={data.placeTitle}
            fontBold
            maxWidth={{ xs: "100%" }}
          />
        </Box>

        {data.images.length > 0 && <PostImages images={data.images} height="200px" /> }

        {data.note && (
          <Box px={2}>
            <Typography my={1}>{data.note}</Typography>
          </Box>
        )}

        {data.stars > 0 && (
          <Box mb={1} px={2}>
            <Stars stars={data.stars} createdByUserID={data.userID} /> 
          </Box>
        )}

        <Box px={2}>
          <Emoji postID={data._id} />
        </Box>

      </Box>
  );
};