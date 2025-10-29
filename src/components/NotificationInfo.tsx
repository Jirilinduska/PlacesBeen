import { NotifType } from "@/interfaces/interfaces"
import { Box, Typography } from "@mui/material"
import { TimeAgo } from "./TimeAgo"
import { EllipsisText } from "./EllipsisText"
import { getReactionIcon } from "@/lib/reactions"


type Props = {
    imageUrl: string
    username: string
    notifType: NotifType
    createdAt: Date
    globalMessage?: string
    globalTitle?: string
    reactionType?: string
}

export const NotificationInfo = ({ imageUrl, username, notifType, createdAt, globalMessage, globalTitle, reactionType } : Props) => {

    const handletext = () => {
        let value = ""
        switch (notifType) {
            case "post_reaction":
                value = "reacted to your post"
                break;
            case "post_deleted":
                value = "Your post has been deleted"
                break;
            case "new_achievement":
                value = "🎉 You achieved a new achievement!"
                break;
            case "tagged_in_post":
                value = "tagged you in post"
                break;
            
            default:
                break;
        }
        return value
    }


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

                <Box display="flex" alignItems="center" gap={0.25}>
                    {reactionType && getReactionIcon(reactionType, 12)}
                    <EllipsisText
                        textValue={handletext()}
                        fontSize={14}
                        maxWidth={{ xs: 150, sm: 400 }}
                    />
                </Box>
            </Box>
            <Box sx={{ color: "black" }}>
                <TimeAgo date={createdAt} />
            </Box>
        </Box>
    </Box>
  );
};