"use client";

import { searchUsersFromClerk } from "@/app/actions"
import { borderRadius } from "@/constants/constants"
import { ISearchClerkUsers } from "@/interfaces/interfaces"
import { Box, IconButton, TextField, Tooltip, Typography } from "@mui/material"
import { useState } from "react"
import { UserBadge } from "./UserBadge"
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';

type Props = {
    taggedUsers: string[]
    addUser: (userID: string) => void
    removeUser: (userID: string) => void
}

export const TagUser = ({ addUser, taggedUsers, removeUser } : Props) => {

    const [search, setSearch] = useState("")
    const [usersArr, setUsersArr] = useState<ISearchClerkUsers[]>([])

    const handleSearchUsernameClerk = async(value: string) => {
        if (!value.trim()) { 
            setUsersArr([])
            return
        }
        const result = await searchUsersFromClerk(value, true, taggedUsers)
        if(result.success) {
            setUsersArr(result.users)
        }
    }

  return (
    <>
        {taggedUsers.length < 2 && <TextField 
            value={search}
            size="small" 
            label="Tag a user" 
            placeholder="username..." 
            fullWidth 
            onChange={(e) => {
                setSearch(e.target.value)
                handleSearchUsernameClerk(e.target.value)
            }}
        />}

        <Box mb={4}>
            {usersArr.map((x) => 
                <Box
                    key={x.id}
                    onClick={() => {
                        addUser(x.id)
                        setSearch("")
                        setUsersArr([])
                    }}
                    p={1}
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    color="black"
                    bgcolor="#e0e0e0"
                    sx={{
                        cursor: "pointer",
                        borderRadius: borderRadius,
                        transition: "all 0.2s ease-in-out", 
                        "&:hover": {
                        bgcolor: "#cfcfcf",
                        color: "#333", 
                        transform: "scale(1.001)"
                        }
                    }}
                >
                    <Box display="flex" alignItems="center" gap={1}>
                        <img width={20} height={20} src={x.imageUrl} alt={x.username} />
                        <Typography>{x.username}</Typography>
                    </Box>
                </Box>
            )}
        </Box>

        <Typography fontWeight={600} sx={{ color: "gray" }}>Tagged users: {`(${taggedUsers.length}/2)`}</Typography>

        <Box>
            {taggedUsers.length > 0 && 
                taggedUsers.map(u => 
                    <Box key={u} mb={1} display="flex" alignItems="center" justifyContent="space-between">
                        <UserBadge userID={u}/>
                        <Tooltip title="Remove">
                            <IconButton onClick={() => removeUser(u)}>
                                <RemoveCircleOutlineIcon color="error" />
                            </IconButton>
                        </Tooltip>
                    </Box>
                )
            }
        </Box>
    </>
  );
};