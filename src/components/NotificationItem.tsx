"use client";

import { Box, Skeleton, Typography } from "@mui/material"
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { INotificationWithUserData } from "@/interfaces/interfaces"
import { useState } from "react"
import { markNotifAsSeen } from "@/app/actions"
import { TimeAgo } from "./TimeAgo"
import Link from "next/link"
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useNotifications } from "@/hooks/useNotifications"

type Props = {
    data: INotificationWithUserData
    onCloseDrawer?: () => void
}

export const NotificationItem = ({ data, onCloseDrawer } : Props) => {

    const { loading } = useNotifications()

    const [notif, setNotif] = useState<INotificationWithUserData>(data)

    const isLink = notif.notifType === "new_achievement" || notif.notifType === "post_reaction" 
    const href = `/post/${notif.postID}` || null

    const handleMarkAsSeen = async() => {
        if(!notif._id) return
        setNotif((prev) => ({...prev, seen: true})) 
        await markNotifAsSeen(notif._id) // todo bez await ? :)
        if(onCloseDrawer) {
            onCloseDrawer()
        }
    }

    const handleText = () => {
        let value = ""
        switch (notif.notifType) {
            case "post_reaction":
                value = "reacted to your post"
                break;
            case "post_deleted":
                value = "Your post has been deleted"
                break;
            default:
                break;
        }
        return value
    }

    return (
        <Box 
            display="flex" 
            justifyContent="space-between"
            alignItems="center" 
            p={1}
            bgcolor={notif.seen ? "white" : "gray"}
            sx={{ cursor: isLink ? "pointer" : "auto" }}
            component={isLink ? Link : Box}
            href={href || undefined}
            onClick={handleMarkAsSeen}
        >
            <Box display="flex" alignItems="center" gap={1}>
                <Box>
                    <img width={50} height={50} className="rounded-full" src={notif.userFrom.imageUrl} alt="notification_image" />
                </Box>
                <Box display="flex" flexDirection="column">
                    <Box display="flex" gap={0.25}>
                        <Typography sx={{ color: "black" }} fontSize={14} fontWeight={600}>{notif.userFrom.username}</Typography>
                        <Typography sx={{ color: "black" }} fontSize={14}>{handleText()}</Typography>
                    </Box>
                    <Box sx={{ color: "black" }}>
                        <TimeAgo date={notif.createdAt} />
                    </Box>
                </Box>
            </Box>

            <Box display="flex" alignItems="center" gap={0.5}>
                {isLink && <OpenInNewIcon sx={{ fontSize: 12, color: "black" }} />}
                {!notif.seen && <FiberManualRecordIcon sx={{ fontSize: 12, color: "black"  }} />}
            </Box>
        </Box>
)}