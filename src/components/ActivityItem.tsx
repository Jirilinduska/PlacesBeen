
import { IActivityWithID } from "@/interfaces/interfaces"
import { Avatar, Box, Button, Typography } from "@mui/material"
import { UserBadge } from "./UserBadge"
import { TimeAgo } from "./TimeAgo"

export const ActivityItem = ({ data } : { data: IActivityWithID }) => {

    const handleText = () => {
        let value: string
        switch (data.activity) {
            case "report_post":
                value = "Reported post"
                break;
            case "upload_post":
                value = "Uploaded new post"
                break;
            case "resolve_report":
                value = "Resolved report"
                break;
            case "lock_user":
                value = "Locked user" 
                break;
            case "unlock_user":
                value = "Unlocked user"
                break;
            case "sign_up":
                value = "Just signed up!"
                break;
            case "deleted_acc":
                value = `${data.deletedUsername} Deleted account`
                break;
            default:
                value = ""
                break;
        } 
        return value 
    }

    const handleButton = () => {
        if(data.activity === "report_post" || data.activity === "resolve_report") {
            return (
                <Button
                    href={`/app-dashboard/reports/${data.reportID}`}
                    size="small"
                    target="_blank"
                    variant="outlined"
                    fullWidth
                >
                    Show report
                </Button> 
            )
        }
        if(data.activity === "upload_post") {
            return (
                <Button
                    href={`/post/${data.postID}`}
                    size="small"
                    target="_blank"
                    variant="outlined"
                    fullWidth
                >
                    Show post
                </Button> 
            )
        }
        if( (data.activity === "lock_user") || (data.activity === "unlock_user") ) {
            return (
                <Button
                    href={`/profile/${data.lockUserID}`}
                    size="small"
                    target="_blank"
                    variant="outlined"
                    fullWidth
                >
                    Show user
                </Button> 
            )
        }
    }

  return (
    <Box display="flex" alignItems="center" justifyContent="space-between" gap={{ xs: 0.5, md: 4 }} mb={{ xs: 2, md: 0.5 }}>
        <Box width={300} display="flex" alignItems={{ xs: "start", md: "center" }} flexDirection={{ xs: "column", md: "row" }} gap={1}>
            {data.activity ! == "deleted_acc"
                ? <Avatar src="/images/default_avatar.png" />
                : <UserBadge userID={data.userID} /> 
            }
            {/* {data.activity !== "deleted_acc" && <UserBadge userID={data.userID} />} */}
            <Typography fontSize={{ xs: 12, md: 14 }}>
                {handleText()}
            </Typography>
        </Box>
        <Box width={300} display="flex" alignItems={{ xs: "end", md: "center" }} flexDirection={{ xs: "column", md: "row" }} gap={1}>
            <Box width={140}>
                {handleButton()}
            </Box>
            <TimeAgo date={data.createdAt} />
        </Box>
    </Box>
  );
};