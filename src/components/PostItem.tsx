"use client"

import { IPost } from "@/interfaces/interfaces"
import { Box, Chip } from "@mui/material"
import { UserBadge } from "./UserBadge"
import { borderRadius } from "@/constants/constants"
import { TripDate } from "./TripDate"
import { TimeAgo } from "./TimeAgo"
import { ButtonOpenInNewTab } from "./ButtonOpenInNewTab"
import { ButtonWithModal } from "./ButtonWithModal"
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { useState } from "react"
import { deletePostByAdmin, deletePostImageByAdmin } from "@/app/actions"
import { useSnackbar } from "notistack"
import ReportProblemIcon from '@mui/icons-material/ReportProblem';

type Props = {
    data: IPost
    isAdminPreview?: boolean
}

export const PostItem = ({ data, isAdminPreview } : Props) => {

    const { enqueueSnackbar } = useSnackbar()
    const [loading, setLoading] = useState(false)
    const [isDeleted, setIsDeleted] = useState(false)
    const [images, setImages] = useState<string[]>(data.images)

    const handleDeletePost = async() => {
        if(!isAdminPreview) return
        setLoading(true)
        const result = await deletePostByAdmin(data._id)
        if(result.success) {
            enqueueSnackbar("Post deleted", { variant: "success" })
            setIsDeleted(true)
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

    const handleDeleteImageFromPost = async(imgUrl: string) => {
        if(!isAdminPreview) return
        setLoading(true)
        const result = await deletePostImageByAdmin(imgUrl, data._id)
        if(result.success) {
            enqueueSnackbar("Image deleted", { variant: "success" })
            const newArr = images.filter(x => x !== imgUrl)
            setImages(newArr)
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    } 

    if(isDeleted) return null

  return (
    <Box boxShadow={3} borderRadius={borderRadius} p={2} mb={4}>

        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
            <UserBadge 
                userID={data.userID} 
                countryCode={data.country_code}
                county={data.county}
                lat={data.lat}
                lon={data.lon}
                municipality={data.municipality}
                placeName={data.placeName}
                showLocation
            />
            <TimeAgo date={data.createdAt} />
        </Box>

        {data.isReported && <Chip icon={<ReportProblemIcon />} label="Reported" color="error" />}

        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
            <TripDate tripDate={data.tripDate} />
            <ButtonOpenInNewTab href={`/post/${data._id}`} />
        </Box>

        {images.length > 0 && 
            <Box display="flex" alignItems="center" flexWrap="wrap" gap={1} mb={2}>
                {images.map(x => (
                    <Box key={x}>
                        <Box width={{ xs: 100, sm: 200 }} height={{ xs: 100, sm: 200 }} key={x} boxShadow={3} mb={1}>
                            <img
                                src={x}
                                alt={x}
                                className="w-full h-full object-cover"
                            />
                        </Box>
                        {isAdminPreview && 
                            <ButtonWithModal
                                btnTitle="Delete Image"
                                color="error"
                                modalTitle="Delete this image?"
                                onDelete={() => handleDeleteImageFromPost(x)}
                                icon={<DeleteForeverIcon />}
                                loading={loading}
                            />
                        }
                    </Box>
                ))}
            </Box>
        }

        {isAdminPreview &&
            <Box display="flex" alignItems="center" justifyContent="flex-end" mb={2}>
                <ButtonWithModal
                    btnTitle="Delete Post"
                    color="error"
                    modalTitle="Delete this post?"
                    onDelete={handleDeletePost}
                    icon={<DeleteForeverIcon />}
                    loading={loading}
                />
            </Box>}
    </Box>
  );
};