"use client";

import { Box, IconButton, Typography } from "@mui/material";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { INotificationWithUserData } from "@/interfaces/interfaces";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { TimeAgo } from "./TimeAgo";
import { useNotifications } from "@/context/useNotifsContext";

type Props = {
  data: INotificationWithUserData;
  onCloseDrawer?: () => void;
};

export const NotificationItem = ({ data, onCloseDrawer }: Props) => {

    const router = useRouter()
    const { deleleNotif, markAsSeen } = useNotifications()

    const [notif, setNotif] = useState<INotificationWithUserData>(data)
    const [isDeleting, setIsDeleting] = useState(false)

    const isLink = notif.notifType === "new_achievement" || notif.notifType === "post_reaction"
    const href = notif.postID ? `/post/${notif.postID}` : null

    const handleMarkAsSeen = async () => {
        if (!notif._id) return
        await markAsSeen(notif._id)
        setNotif((prev) => ({...prev, seen: true}))
    }

    const handleClick = async () => {
        await handleMarkAsSeen()
        if (onCloseDrawer) onCloseDrawer()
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
      onKeyDown={(e) => {
        if (e.key === "Enter") handleClick();
      }}
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      p={1}
      bgcolor={notif.seen ? "white" : "gray"}
      sx={{ cursor: "pointer" }}
    >
      <Box display="flex" alignItems="center" gap={1}>
        <img
          width={50}
          height={50}
          className="rounded-full"
          src={notif.userFrom.imageUrl}
          alt="notification_image"
        />
        <Box display="flex" flexDirection="column">
          <Box display="flex" gap={0.25}>
            <Typography sx={{ color: "black" }} fontSize={14} fontWeight={600}>
              {notif.userFrom.username}
            </Typography>
            <Typography sx={{ color: "black" }} fontSize={14}>
              {notif.notifType === "post_reaction" ? "reacted to your post" : notif.notifType === "post_deleted" ? "Your post has been deleted" : ""}
            </Typography>
          </Box>
          <Box sx={{ color: "black" }}>
            <TimeAgo date={notif.createdAt} />
          </Box>
        </Box>
      </Box>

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
