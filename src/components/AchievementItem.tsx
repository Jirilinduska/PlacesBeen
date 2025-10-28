"use client";

import { borderRadius } from "@/constants/constants"
import { Box, Skeleton, Tooltip, Typography } from "@mui/material"
import WhereToVoteIcon from '@mui/icons-material/WhereToVote';

type Props = {
    bgcolor?: boolean
    showCompletedIcon?: boolean
    emojiIcon: string
    title: string
    description: string
    subTitle?: string,
    loading?: boolean
}

export const AchievementItem = ({ bgcolor, showCompletedIcon, emojiIcon, title, description, subTitle, loading } : Props ) => {

  return (
    <Box 
        borderRadius={borderRadius} 
        boxShadow={3} 
        p={2} 
        width={300}
        height={loading ? 250 : "auto"}
        display="flex"
        flexDirection="column"
        alignItems="center"
        gap={1}
        bgcolor={bgcolor ? "white" : "grey.200"}
        position="relative"
    >
        {showCompletedIcon && 
            <Box position="absolute" top={4} right={4}> 
                {loading 
                    ? <Skeleton variant="circular" width={20} />
                    :  (
                        <Tooltip title="Completed">
                            <WhereToVoteIcon color="success"/>
                        </Tooltip>
                    )   
                }
            </Box>
        }

        <Box display="flex" alignItems="center" justifyContent="center">
            {loading 
                ? <Skeleton variant="circular" width={60} height={60} /> 
                : (
                    <>
                        <Typography textAlign="center" fontSize={16}>✨</Typography>
                        <Typography textAlign="center" fontSize={40}>{emojiIcon}</Typography>
                        <Typography textAlign="center" fontSize={16}>✨</Typography>
                    </>
                )
            }
        </Box>
        {loading ? <Skeleton variant="text" width="100%"/> : <Typography textAlign="center" fontWeight={600}>{title}</Typography>}
        {loading ? <Skeleton variant="text" width="100%"/> : <Typography textAlign="center" fontSize={12} sx={{ color: "gray" }}>{description}</Typography>}
        {subTitle && <Typography fontSize={12} fontWeight={600} textAlign="center" sx={{ color: "black" }}>{subTitle}</Typography>}
    </Box>
  );
};