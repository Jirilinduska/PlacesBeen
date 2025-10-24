import { NotifType } from "@/interfaces/interfaces"
import { Box, Typography } from "@mui/material"
import { TimeAgo } from "./TimeAgo"
import { EllipsisText } from "./EllipsisText"


type Props = {
    imageUrl: string
    username: string
    notifType: NotifType
    createdAt: Date
    globalMessage?: string
    globalTitle?: string
}

export const NotificationInfo = ({ imageUrl, username, notifType, createdAt, globalMessage, globalTitle } : Props) => {


    if(notifType === "global") {
        return (
            <Box display="flex" alignItems="center" gap={1}>

                <img
                    width={50}
                    height={50}
                    className="rounded-full"
                    src={imageUrl}
                    alt="notification_image"
                />

                <Box>
                    <EllipsisText
                        textValue={globalTitle || ""}
                        fontBold
                        fontSize={14}
                        maxWidth={{ xs: 250, sm: 400 }}
                    />
                    <EllipsisText
                        textValue={globalMessage || ""}
                        fontSize={12}
                        maxWidth={{ xs: 250, sm: 400 }}
                    />
                </Box>
            </Box>
        )
    }

  return (
    <Box display="flex" alignItems="center" gap={1}>
        <img
        width={50}
        height={50}
        className="rounded-full"
        src={imageUrl}
        alt="notification_image"
    />
        <Box display="flex" flexDirection="column">

            <Box display="flex" gap={1}>
                
                <Typography sx={{ color: "black" }} fontSize={14} fontWeight={600}>
                    {username}
                </Typography>

                <Typography sx={{ color: "black" }} fontSize={14}>
                    {notifType === "post_reaction" ? "reacted to your post" : notifType === "post_deleted" ? "Your post has been deleted" : ""}
                </Typography> 
            </Box>
            <Box sx={{ color: "black" }}>
                <TimeAgo date={createdAt} />
            </Box>
        </Box>
    </Box>
  );
};