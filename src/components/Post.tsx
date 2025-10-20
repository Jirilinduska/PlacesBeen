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
import { useIsMobile } from "@/hooks/useIsMobile"

type Props = {
  data: IPost
  fullWidth?: boolean
}

export const Post = ({ data, fullWidth } : Props) => {

  const isMobile = useIsMobile()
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

        {data.beenThere && 
          <Box px={2} my={1} fontWeight={600} width="100%">
            <EllipsisText 
              textValue={data.placeTitle}
              fontBold
              maxWidth={{ xs: "100%" }}
            />
          </Box>
        }

        {!data.beenThere &&
          <Box px={2} my={1} width="100%">
            <Typography fontWeight={600}>
              Wants visit {data.placeTitle}
            </Typography>
          </Box>
        }

        {data.images.length > 0 && <PostImages images={data.images} height={isMobile ? "200px" : "300px"} /> }

        {data.note && (
          <Box px={2}>
            <Typography my={1}>{data.note}</Typography>
          </Box>
        )}

        {data.stars > 0 && data.beenThere &&(
          <Box mb={1} px={2}>
            <Stars stars={data.stars} createdByUserID={data.userID} /> 
          </Box>
        )}

        {data.beenThere && 
          <Box px={2}>
            <Emoji postID={data._id} />
          </Box>
        }

      </Box>
  );
};