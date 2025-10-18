"use client";

import { Avatar, Box, Button, Divider, List, ListItem, ListItemAvatar, ListItemText, TextField, Typography } from "@mui/material"
import ReportGmailerrorredIcon from '@mui/icons-material/ReportGmailerrorred'; // SOLVED
import ReportIcon from '@mui/icons-material/Report'; // PENDING
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { UserBadge } from "./UserBadge"
import { useAuth } from "@clerk/nextjs"
import { ResolveReport } from "@/interfaces/interfaces"
import { useState } from "react"
import { resolveReport } from "@/app/actions"
import { useSnackbar } from "notistack"
import { TimeAgo } from "./TimeAgo"
import { useRouter } from "next/navigation"

type Props = {
    reportID: string
    isSolved: boolean
    reason: string
    commentFromUser: string
    reportedBy: string
    solvedBy: string
    commentSolvedBy: string
    reportedAt: string
    postID: string
}

export const ReportInfo = ({ reportID, isSolved, reason, commentFromUser, reportedBy, solvedBy, commentSolvedBy, reportedAt, postID } : Props) => {

    const { userId } = useAuth()
    const { enqueueSnackbar } = useSnackbar()
    const router = useRouter()

    const [data, setData] = useState({
        solved: isSolved,
        solvedComment: commentSolvedBy || "",
        errMsg: "",
        solvedByUserID: solvedBy || ""
    })

    const handleResolve = async(resolved: ResolveReport) => {
        if(!userId) return
        if(!data.solvedComment) {
            setData((prev) => ({...prev, errMsg: "Please enter comment"}))
            return
        }
        const result = await resolveReport(reportID, resolved, data.solvedComment)
        if(result.success) {
            enqueueSnackbar("Report resolved", { variant: "success" })
            setData((prev) => ({...prev, errMsg: "", solved: true, solvedByUserID: userId }))
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
    }
  return (
    <Box>

        <List sx={{ width: '100%' }}>

            {/* STATUS */}
            <ListItem>
                <ListItemAvatar>
                <Avatar>
                    {data.solved ? <ReportGmailerrorredIcon color="success" /> : <ReportIcon color="error"/> }
                </Avatar>
                </ListItemAvatar>
                <ListItemText primary="Status" secondary={data.solved ? "SOLVED" : "PENDING"} />
            </ListItem>

            {/* REPORT ID  */}
            <ListItem>
                <ListItemAvatar>
                <Avatar>
                    <Typography fontSize={24}>🆔</Typography>
                </Avatar>
                </ListItemAvatar>
                <ListItemText primary="Report ID" secondary={reportID} />
            </ListItem>

            {/* REASON */}
            <ListItem>
                <ListItemAvatar>
                <Avatar>
                    <ErrorOutlineIcon />
                </Avatar>
                </ListItemAvatar>
                <ListItemText primary="Reason" secondary={reason} />
            </ListItem>

            {/* COMMENT FROM USER */}
            <ListItem>
                <ListItemAvatar>
                <Avatar>
                    <ErrorOutlineIcon />
                </Avatar>
                </ListItemAvatar>
                <ListItemText primary="Comment from user" secondary={commentFromUser || "___"} />
            </ListItem>

        </List>

        <Box mb={1} display="flex" alignItems="center" gap={0.5}>
            <Typography fontSize={12}>Reported by:</Typography>
            <UserBadge hideImg userID={reportedBy} />
        </Box>

        <Box mb={1} display="flex" alignItems="center" gap={0.5}>
            <Typography fontSize={12}>Reported </Typography>
            <TimeAgo date={new Date(reportedAt)}/>
        </Box>

        <Button
            href={`/app-dashboard/posts?postId=${postID} `}
            target="_blank"
            sx={{ display: "block", mb: 1, width: 200 }}
            size="small"
            variant="outlined"
        >
            Show Reported Post
        </Button>
        
        <Box mt={4} mb={2}>
            {data.solved
                ? (
                    <Box display="flex" alignItems="center" justifyContent="space-between">
                        <Typography>{data.solvedComment}</Typography>
                            <Box display="flex" alignItems="center" gap={1}>
                                <Typography>Resolved by:</Typography>
                                {data.solvedByUserID && <UserBadge userID={data.solvedByUserID} hideImg />}
                            </Box>
                        </Box>
                    )
                    : <TextField 
                        value={data.solvedComment} 
                        onChange={(e) => setData((prev) => ({...prev, solvedComment: e.target.value }))}
                        error={data.errMsg !== ""}
                        helperText={data.errMsg}
                        fullWidth
                        size="small"
                        label="Enter comment before resolving"
                    />
                }
        </Box>

        <Divider sx={{ my: 2 }} />

        {!data.solved &&
            <>
                <Box display="flex" alignItems="center" gap={2}> 
                    <Button
                        sx={{ width: 150 }}
                        size="small"
                        variant="contained"
                        color="error"
                        onClick={() => handleResolve("delete_post")}
                    >
                        Delete post 
                    </Button>
                    <Button
                        sx={{ width: 150 }}
                        size="small"
                        variant="contained"
                        color="success"
                        onClick={() => handleResolve("keep_post")}
                    >
                        Keep post
                    </Button>
                </Box>
            </>
        }
    </Box>
  );
};