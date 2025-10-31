"use client";

import { ISearchClerkUsers } from "@/interfaces/interfaces"
import { Box, Button, TextField, Typography } from "@mui/material"
import { useState } from "react"
import { UserItem } from "./UserItem"
import { getClerkUsers, getUserFromClerk, searchUsersFromClerk } from "@/app/actions"

type Props = {
    initialUsers: ISearchClerkUsers[]
    inputUsername?: boolean
    inputUserIDClerk?: boolean
    showLastTimeActive?: boolean
    redirectTo: "profile" | "userinfo"
}

export const UsersList = ({ initialUsers, inputUserIDClerk, inputUsername, showLastTimeActive, redirectTo } : Props) => {

    const [usersArr, setUsersArr] = useState<ISearchClerkUsers[]>(initialUsers.sort((a,b) => Number(b.role === "admin") - Number(a.role === "admin")))
    const [skip, setSkip] = useState(initialUsers.length)
    const [loading, setLoading] = useState(false)
    const [noMore, setNoMore] = useState(false)
    const [errMsg, setErrMsg] = useState("")

    const [search, setSearch] = useState({
        inputUserIDClerk: "",
        inputUsername: ""
    })

    const handleSearchUsernameClerk = async(value: string) => {
        if (!value.trim()) { 
            setUsersArr(initialUsers)
            return
        }
        const result = await searchUsersFromClerk(value)
        if(result.success) {
            setUsersArr(result.users)
        }
    }

    const handleSearchUserIDClerk = async(value: string) => {
        if (!value.trim()) {
            setUsersArr(initialUsers)
            return
        }
        const result = await getUserFromClerk(value)
        if(result.success) {
            setUsersArr([{
                id: result.id, 
                imageUrl: result.imageUrl, 
                lastActiveAt: result.lastActiveAt, 
                locked: result.locked, 
                role: result.role, 
                username: result.username
            }])
        } else {
            setErrMsg(result.errMsg)
            setUsersArr([])
        } 
    }

    const handleShowMore = async() => {
        const result = await getClerkUsers(skip)
        if(result.success) {
            if (result.users?.length === 0) {
                setLoading(false)
                setNoMore(true)
                return
            }
            setUsersArr(prev => [...prev, ...result.users || []])
            setSkip(prev => prev + (result.users?.length || 0))
        }
    }

  return (
    <Box color="black">
        <Box display="flex" flexDirection={{ xs: "column", md: "row" }} justifyContent="space-between" gap={4} my={4}>

            {inputUsername &&
                <TextField 
                    fullWidth 
                    size="small" 
                    label="Username" 
                    value={search.inputUsername}
                    onChange={(e) => {
                        setSearch((prev) => ({ 
                            ...prev, 
                            inputUsername: e.target.value,
                            inputUserIDClerk: "",
                        }))
                        handleSearchUsernameClerk(e.target.value)
                    }}
                />
            }

            {inputUserIDClerk &&
                <TextField 
                    fullWidth 
                    size="small" 
                    label="UserID (clerk)" 
                    value={search.inputUserIDClerk}
                    onChange={(e) => {
                        setSearch((prev) => ({ 
                            ...prev, 
                            inputUserIDClerk: e.target.value,
                            inputUsername: "",
                        }))
                        handleSearchUserIDClerk(e.target.value)
                    }}
                />
            }

        </Box>

        <Box>
            {errMsg && <Typography color="error" textAlign="center" fontWeight={600}>{errMsg}</Typography>}

            {usersArr.map(x => {
                return (
                <UserItem
                    key={x.id}
                    imgUrl={x.imageUrl}
                    username={x.username || ""}
                    showLastTimeActive={showLastTimeActive}
                    redirectTo={redirectTo}
                    userRole={x.role}
                    locked={x.locked}
                    userIDClerk={x.id}
                />
                )
            })}
        </Box>

        {!errMsg && 
            <Button
                variant="contained"
                onClick={handleShowMore}
                disabled={noMore}
                loading={loading}
                sx={{ mt: 2 }}
            >
                {loading ? "Loading..." : "Show more"}
            </Button>
        }

    </Box>
  );
};