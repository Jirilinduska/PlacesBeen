"use client"

import { Box, Tooltip, Typography } from "@mui/material"
import BlockIcon from '@mui/icons-material/Block';
import { borderRadius } from "@/constants/constants"
import { useRouter } from "next/navigation"
import { TimeAgo } from "./TimeAgo"

type Props = {
    username: string
    imgUrl: string
    userIDClerk: string
    lastActiveAt: number | null
    showLastTimeActive?: boolean
    redirectTo: "profile" | "userinfo"
}

export const UserItem = ({ username, imgUrl, userIDClerk, lastActiveAt, showLastTimeActive, redirectTo } : Props) => {

    const router = useRouter()

    const handleRedirect = () => {
        if(redirectTo === "profile") {
            router.push(`/profile/${userIDClerk}`)
        } else if (redirectTo === "userinfo") {
            router.push(`/app-dashboard/users/${userIDClerk}`)
        }
    }

  return (
    <Box 
        boxShadow={3} 
        p={2} 
        display="flex" 
        alignItems="center" 
        justifyContent="space-between" 
        borderRadius={borderRadius}
        onClick={handleRedirect}
        sx={{ cursor: "pointer" }}
    >
        
        <Box display="flex" gap={2} alignItems="center">
            <Box height={50} width={50}>
                <img
                    className="w-full h-full rounded-full"
                    alt={username}
                    src={imgUrl || "/images/default_avatar.png"}
                />
            </Box>
            <Typography fontWeight={600}>{username || "No Username"}</Typography>
        </Box>
        
        <Box display="flex" flexDirection="column" alignItems="flex-end">
            {lastActiveAt && showLastTimeActive &&
                <Box mb={1} display="flex" alignItems="center" gap={0.5}>
                    <Typography fontSize={12}>Last active: </Typography>
                    <TimeAgo date={new Date(lastActiveAt)}/>
                </Box>
            }

        </Box>

    </Box>
  );
};