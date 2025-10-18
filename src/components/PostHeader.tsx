"use client";

import { Box, Tooltip, Typography } from "@mui/material"
import { IPost } from "@/interfaces/interfaces"
import { TimeAgo } from "./TimeAgo"
import PublicIcon from '@mui/icons-material/Public';
import LockIcon from '@mui/icons-material/Lock';
import { UserBadge } from "./UserBadge"
import { PostMenu } from "./PostMenu"
import { ButtonOpenInNewTab } from "./ButtonOpenInNewTab"
import { ButtonMarkAsVisited } from "./ButtonMarkAsVisited"

type Props = {
    data: IPost
    onDelete: () => Promise<void>
    loading?: boolean
}

export const PostHeader = ({ data, onDelete, loading } : Props) => {

  return (
    <Box display="flex" alignItems="center" justifyContent="space-between">


        <UserBadge 
            userID={data.userID} 
            showLocation
            county={data.county}
            lat={data.lat}
            lon={data.lon}
            municipality={data.municipality}
            placeName={data.placeName}
            countryCode={data.country_code}
        />

        <Box display="flex" alignItems="center">
        
            <Box mr={2} display={{ xs: "none", sm: "block" }}>
                <TimeAgo date={data.createdAt} />
            </Box>

            {!data.beenThere &&
                <ButtonMarkAsVisited postCreatedBy={data.userID} postID={data._id} />
            }
        
            {data.isPublic 
                ? (
                <Tooltip title="Public">
                    <PublicIcon fontSize="small" />
                </Tooltip>
                ) : (
                <Tooltip title="Private">
                    <LockIcon fontSize="small" /> 
                </Tooltip>
            )}

            <ButtonOpenInNewTab href={`/post/${data._id}`} />

            <PostMenu 
                postID={data._id} 
                createdBy={data.userID} 
                onDelete={onDelete}
                loading={loading}
            />

        </Box>
  </Box>
  );
};