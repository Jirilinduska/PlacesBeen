"use client"

import { IconButton, Tooltip } from "@mui/material"
import BeenhereIcon from '@mui/icons-material/Beenhere';
import { useUser } from "@clerk/nextjs"

type Props = {
    postCreatedBy: string
    postID: string
    fontSize?: "small" | "medium" | "large"
}

export const ButtonMarkAsVisited = ({ postCreatedBy, postID, fontSize = "small" } : Props) => {

    const { user } = useUser()

    if(!user) return null
    if(postCreatedBy !== user.id) return null

  return (
    <Tooltip title="Mark as visited">
        <IconButton href={`/post/${postID}/visited`}>
            <BeenhereIcon fontSize={fontSize} color="success" />
        </IconButton>
    </Tooltip>
  );
};