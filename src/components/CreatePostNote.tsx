
"use client";

import { useCreatePost } from "@/context/useCreatePostContext"
import { Box, Chip, IconButton, TextField, Tooltip } from "@mui/material"
import PublicIcon from '@mui/icons-material/Public';
import LockIcon from '@mui/icons-material/Lock';
import { TagUser } from "./TagUser"

export const CreatePostNote = () => {

    const { step, newPlaceData, setNewPlaceData, tagUser, untagUser } = useCreatePost()

    if(step !== "add_note") return null

  return (
    <>
        <TextField 
            value={newPlaceData.note}
            onChange={(e) => setNewPlaceData((prev) => ({...prev, note: e.target.value}))} 
            size="small" 
            label="Add a description..." 
            multiline 
            rows={6} 
            fullWidth 
        />

        <Box my={4} width="100%">
            <TagUser addUser={tagUser} taggedUsers={newPlaceData.taggedUsers} removeUser={untagUser} />
        </Box>

        <Chip variant="filled" color="info" label="Privacy" sx={{ fontWeight: 600, fontSize: 14, p: 1, mb: 2 }}></Chip>

        <Box>
            <Tooltip title="Public">
                <IconButton onClick={() => setNewPlaceData((prev) => ({...prev, isPublic: true}))}>
                    <PublicIcon className={newPlaceData.isPublic ? "text-blue-500" : ""} />
                </IconButton>
            </Tooltip>
            <Tooltip title="Private">
                <IconButton onClick={() => setNewPlaceData((prev) => ({...prev, isPublic: false}))}>
                    <LockIcon className={!newPlaceData.isPublic ? "text-blue-500" : ""} />
                </IconButton>
            </Tooltip>
        </Box>

    </>
  );
};