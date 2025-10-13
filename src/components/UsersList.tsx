"use client";

import { IClerkUser, IUserRoles } from "@/interfaces/interfaces"
import { Box, Button, TextField } from "@mui/material"
import { useState } from "react"
import { UserItem } from "./UserItem"

type Props = {
    initialUsers: IClerkUser[]
    inputUsername?: boolean
    inputUserIDMongo?: boolean
    inputUserIDClerk?: boolean
    showLastTimeActive?: boolean
    redirectTo: "profile" | "userinfo"
}

export const UsersList = ({ initialUsers, inputUserIDClerk, inputUserIDMongo, inputUsername, showLastTimeActive, redirectTo } : Props) => {

    // TODO - Show more :)

    const [usersArr, setUsersArr] = useState<IClerkUser[]>(initialUsers)
    const [skip, setSkip] = useState(initialUsers.length)
    const [loading, setLoading] = useState(false)
    const [noMore, setNoMore] = useState(false)

    const [search, setSearch] = useState({
        inputUserIDClerk: "",
        inputUserIDMongo: "",
        inputUsername: ""
    })

    const handleSearchUsernameClerk = async() => {

    }

    const handleSearchUserIDMongo = async() => {}
    const handleSearchUserIDClerk = async() => {}

    // const usersClerk = (await client.users.getUserList({
    //     limit: 5,
    //     offset: 5, // přeskočí prvních 5
    //   })).data
    const handleShowMore = async() => {}

  return (
    <Box color="black">
        <Box display="flex" flexDirection={{ xs: "column", md: "row" }} justifyContent="space-between" gap={4} my={4}>

            {inputUsername &&
                <TextField 
                    fullWidth 
                    size="small" 
                    label="Username" 
                    value={search.inputUsername}
                />
            }

            {inputUserIDMongo &&
                <TextField 
                    fullWidth 
                    size="small" 
                    label="UserID (mongoDB)" 
                    value={search.inputUserIDMongo}
                />
            }

            {inputUserIDClerk &&
                <TextField 
                    fullWidth 
                    size="small" 
                    label="UserID (clerk)" 
                    value={search.inputUserIDClerk}
                />
            }

        </Box>

        <Box>
            {usersArr.map(x => {
                return (
                <UserItem
                    key={x.id}
                    imgUrl={x.imageUrl}
                    username={x.username || ""}
                    userIDClerk={x.id}
                    lastActiveAt={x.lastActiveAt}
                    showLastTimeActive={showLastTimeActive}
                    redirectTo={redirectTo}
                    userRole={x.role}
                    locked={x.locked}
                />
                )
            })}
        </Box>

        <Button
            variant="contained"
            onClick={handleShowMore}
            disabled={noMore}
            loading={loading}
            sx={{ mt: 2 }}
        >
            {loading ? "Loading..." : "Show more"}
        </Button>

    </Box>
  );
};