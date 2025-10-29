"use client";

import { Box, IconButton } from "@mui/material";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { INotificationWithUserData } from "@/interfaces/interfaces";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useNotifications } from "@/context/useNotifsContext";
import { NotificationInfo } from "./NotificationInfo"
import { useAuth } from "@clerk/nextjs"

type Props = {
  data: INotificationWithUserData;
  onCloseDrawer?: () => void;
}

export const NotificationItem = ({ data, onCloseDrawer }: Props) => {

    const { userId } = useAuth()
    const router = useRouter()
    const { deleleNotif, markAsSeen } = useNotifications()

    const [notif, setNotif] = useState<INotificationWithUserData>(data)
    const [isDeleting, setIsDeleting] = useState(false)

    const handleHref = () => {
      if(notif.notifType === "post_reaction" && notif.postID) {
        return `/post/${notif.postID}` 
      }
      if(notif.notifType === "global" && notif._id) {
        return `/notifications/${notif._id}`
      }
      if(notif.notifType === "new_achievement")  {
        return `/profile/${userId}/achievements/${notif.achievementID}`
      }
      if(notif.notifType === "tagged_in_post")  {
        return `/post/${notif.postID}` 
      }
      return null
    }

    const isLink = notif.notifType === "new_achievement" || notif.notifType === "post_reaction" || notif.notifType === "global" || notif.notifType === "tagged_in_post"
    const href = handleHref()

    const handleMarkAsSeen = async () => {
        if (!notif._id) return
        await markAsSeen(notif._id)
        setNotif((prev) => ({...prev, seen: true}))
    }

    const handleClick = async () => {
        await handleMarkAsSeen()
        if (onCloseDrawer) {
          onCloseDrawer()
        }
        
        if (isLink && href) {
        router.push(href)
        }
    }

    const handleDelete = async (e: React.MouseEvent) => {
        e.stopPropagation()
        e.preventDefault()
        if (!notif._id) return
        setIsDeleting(true)
        await deleleNotif(notif._id)
  }

  if (isDeleting) return null

  return (
    <Box
      onClick={handleClick}
      role="button"
      tabIndex={0}
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      p={1}
      bgcolor={notif.seen ? "white" : "gray"}
      sx={{ cursor: "pointer" }}
    >

      <NotificationInfo
        imageUrl={notif.userFrom.imageUrl}
        username={notif.userFrom.username}
        notifType={notif.notifType}
        createdAt={notif.createdAt}
        globalMessage={notif.globalMessage}
        globalTitle={notif.globalTitle}
        reactionType={notif.reactionType}
      />

      <Box display="flex" alignItems="center" gap={0.5}>
        {isLink && (
          <Box
            onClick={(e) => {
              e.stopPropagation()
              handleMarkAsSeen().then(() => {
                if (onCloseDrawer) onCloseDrawer()
                if (href) router.push(href)
              })
            }}
            sx={{ display: "flex", alignItems: "center" }}
          >
            <OpenInNewIcon sx={{ fontSize: 12, color: "black" }} />
          </Box>
        )}

        {!notif.seen && <FiberManualRecordIcon sx={{ fontSize: 12, color: "black" }} />}

        {notif.seen && 
            <IconButton
                onClick={handleDelete}
                size="small"
            >
                <DeleteForeverIcon color="error" />
            </IconButton>
        }
      </Box>
    </Box>
  );
};
