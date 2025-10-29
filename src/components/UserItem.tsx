"use client"

import { Box, Tooltip, Typography } from "@mui/material"
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { borderRadius } from "@/constants/constants"
import { TimeAgo } from "./TimeAgo"
import { IUserRoles } from "@/interfaces/interfaces"
import BlockIcon from '@mui/icons-material/Block';
import Link from "next/link"
import { useEffect, useState } from "react"
import { getLastTimeActive } from "@/app/actions"

type Props = {
    username: string
    imgUrl: string
    userIDClerk: string
    showLastTimeActive?: boolean
    redirectTo: "profile" | "userinfo"
    userRole: IUserRoles | null
    locked: boolean
}


const adminIcon = (role: IUserRoles) => {
    if(role === "admin") {
        return (
            <Tooltip title="Admin">
                <AdminPanelSettingsIcon />
            </Tooltip>
        )
    }
    if(role === "subadmin") {
        return (
            <Tooltip title="SubAdmin">
                <RemoveRedEyeIcon />
            </Tooltip>
        )
    }
}

export const UserItem = ({ username, imgUrl, userIDClerk, showLastTimeActive, redirectTo, userRole, locked } : Props) => {

    const [lastActive, setLastActive] = useState<Date | null>(null)

    useEffect(() => {
        const fetchData = async() => {
            console.log("volam")
            const result = await getLastTimeActive(userIDClerk)
            console.log(result)
            if(result.success) setLastActive(result.lastTimeActive)
        }
        fetchData()
    }, [userIDClerk])

    const href =
        redirectTo === "profile" 
            ? `/profile/${userIDClerk}`
            : `/app-dashboard/users/${userIDClerk}`

  return (
    <Box 
        boxShadow={3} 
        p={2} 
        display="flex" 
        alignItems={{ xs: "start", sm: "center" }} 
        justifyContent="space-between" 
        gap={{ xs: 2, sm: 0 }}
        flexDirection={{ xs: "column", sm: "row" }}
        borderRadius={borderRadius}
        sx={{ cursor: "pointer" }}
        component={Link}
        href={href}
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
        
        <Box display="flex" flexDirection={{ xs: "row", sm: "column" }} alignItems={{ xs: "center", sm: "flex-end" }} gap={{ xs: 2, sm: 0 }}>
            {lastActive && showLastTimeActive &&
                <Box mb={1} display="flex" alignItems="center" gap={0.5}>
                    <Typography fontSize={12}>Last active: </Typography>
                    <TimeAgo date={lastActive}/>
                </Box>
            }
            <Box display="flex" alignItems="center" gap={2}>
                {locked
                    ? <Tooltip title="Locked"><BlockIcon color="error" /></Tooltip>
                    : <>{userRole && adminIcon(userRole)}</>
                }
            </Box>

        </Box>

    </Box>
  );
};