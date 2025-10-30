"use client";

import { IPost } from "@/interfaces/interfaces"
import { Box, Divider, Tooltip, Typography } from "@mui/material"
import { borderRadius } from "@/constants/constants"
import { PostImages } from "./PostImages"
import { useState } from "react"
import { deletePost } from "@/app/actions"
import { useSnackbar } from "notistack"
import { TripDate } from "./TripDate"
import { UserBadge } from "./UserBadge"
import { PostLocation } from "./PostLocation"
import { PostMenu } from "./PostMenu"
import LockIcon from '@mui/icons-material/Lock';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { ButtonWithModal } from "./ButtonWithModal"
import { useAuth } from "@clerk/clerk-react"
import { isContentMine } from "@/helpers/isContentMine"
import { ButtonMarkAsVisited } from "./ButtonMarkAsVisited"
import { ButtonSavePost } from "./ButtonSavePost"
import { EmojiMenu } from "./EmojiMenu"
import { TaggedUser } from "./TaggedUser"
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";

type Props = {
  data: IPost
  fullWidth?: boolean
  isPreview?: boolean
  imagesHeight?: string
}

export const Post = ({ data, fullWidth, isPreview, imagesHeight } : Props) => {

  const { userId } = useAuth()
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

  if(!data.beenThere) return (
    <Box
      boxShadow={6}
      width={fullWidth ? "100%" : { xs: "95%", md: "75%", lg: "50%" }}
      mb={4}
      borderRadius={borderRadius}
      color="black"
      overflow="hidden"
    >
      <Box p={1} display="flex" alignItems={{ xs: "start", sm: "center" }} justifyContent="space-between" flexDirection={{ xs: "column", sm: "row" }}>
        <Box display="flex" alignItems="center" gap={0.5} fontSize={{ xs: 11, sm: 12 }}>
          <UserBadge userID={data.userID} />
          <Typography fontSize={{ xs: 11, sm: 12 }}>wants visit</Typography>
          <Box fontSize={{ xs: 11, sm: 11 }}>
            <PostLocation 
              countryCode={data.country_code}
              county={data.county}
              lat={data.lat}
              lon={data.lon}
              municipality={data.municipality}
              placeName={data.placeName}
              hideIcon
            />
          </Box>
        </Box>
        {userId && isContentMine(userId, data.userID) && !isPreview && 
          <Box width={{ xs: "100%", sm: "auto" }} display="flex" alignItems="center" justifyContent={{ xs: "flex-end", sm: "start" }}>
            <ButtonMarkAsVisited 
              postCreatedBy={data.userID}
              postID={data._id}
              fontSize="small"
            />
            <ButtonWithModal 
              btnTitle="Delete post"
              color="error"
              modalTitle="Delete this post?"
              onDelete={handleDeletePost}
              icon={<DeleteForeverIcon fontSize="medium"/>}
              iconButton
              loading={loading}
            />
          </Box>
        }
      </Box>
    </Box>
  )

  return (
    <Box  
      boxShadow={6}
      width={fullWidth ? "100%" : { xs: "95%", md: "75%", lg: "50%" }}
      mb={4}
      borderRadius={borderRadius}
      color="black"
      overflow="hidden"
    >
      <Box>
        <PostImages images={data.images} height={imagesHeight || "300px"} />
      </Box>

      <Box p={1}>

        <Box display="flex" alignItems="center" justifyContent="space-between" fontSize={12}>
          <UserBadge userID={data.userID} />
          <Box display="flex" flexDirection="column" alignItems="flex-end">
            <PostLocation 
              countryCode={data.country_code}
              county={data.county}
              lat={data.lat}
              lon={data.lon}
              municipality={data.municipality}
              placeName={data.placeName}
              hideIcon
            />
            <TripDate tripDate={data.tripDate} />
          </Box>
        </Box>

        {data.taggedUsers.length > 0 && 
          <Box display="flex" alignItems="center" gap={1}>
            {data.taggedUsers.map(x => <TaggedUser key={x} userID={x} />)}
          </Box>
        }

       {data.note && 
          <>
            <Divider sx={{ my: 1 }} />

            <Typography fontSize={12} sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
              {data.note}
            </Typography>
          </>
        }

        <Divider sx={{ my: 1 }} />

        <Box display="flex" alignItems="center" justifyContent="space-between">

          {isPreview 
            ? <EmojiEmotionsIcon color="action" />
            : <EmojiMenu postID={data._id} />
          }
          
          <Box>
            {userId && 
              <ButtonSavePost 
                postID={data._id} 
                isSavedByMe={data.savedBy.includes(userId)} 
                postCreatedBy={data.userID}
                savedCount={data.savedBy.length}
              />
            }
            {!data.isPublic && 
              <Tooltip title="Private">
                <LockIcon fontSize="small" /> 
              </Tooltip>  
            }
            <PostMenu 
              postID={data._id} 
              createdBy={data.userID} 
              onDelete={handleDeletePost}
              loading={loading}
              beenThere={data.beenThere}
              isPreview={isPreview}
            />
          </Box>
        </Box>

      </Box>

    </Box>
  )
};