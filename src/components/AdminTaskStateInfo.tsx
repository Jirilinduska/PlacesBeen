import { Box, Typography } from "@mui/material"
import { UserBadge } from "./UserBadge"
import { TimeAgo } from "./TimeAgo"
import { TaskState } from "@/interfaces/interfaces"

type Props = {
    taskState: TaskState
    userId: string,
    createdAt: Date
}

const FONT_SIZE = 12

export const AdminTaskStateInfo = ({ taskState, userId, createdAt } : Props) => {

    const handleText = () => {
        if(taskState === "TODO") return "Created"
        if(taskState === "IN_PROGRESS") return "Started"
        if(taskState === "CANCELED") return "Canceled"
        if(taskState === "DONE") return "Finished"
    }

  return (
    <Box>
        <Box display="flex" alignItems="center">
            <Typography fontSize={{ xs: 10, sm: 12 }}>{handleText()} by</Typography>
            <UserBadge userID={userId} hideImg />
        </Box>

        <Box display="flex" alignItems={{ xs: "start", sm: "row" }} gap={{ xs: 0, sm: 1 }} flexDirection={{ xs: "column", sm: "row" }}>
            <Typography fontSize={{ xs: 10, sm: 12 }}>{handleText()} at</Typography>
            <Box display="flex" alignItems="center" gap={1}>
                <Typography fontSize={{ xs: 10, sm: 12 }} fontWeight={600}>{createdAt.toLocaleString()}</Typography>  
                <Box display="flex" alignItems="center" fontSize={{ xs: 10, sm: 12 }}>
                    (<TimeAgo date={createdAt}/>)
                </Box> 
            </Box>
        </Box>
    </Box>
  );
};