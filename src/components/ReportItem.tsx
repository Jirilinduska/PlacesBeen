"use client"

import { ReportReason, ResolveReport } from "@/interfaces/interfaces"
import { Box, Button, TextField, Typography } from "@mui/material"
import { TimeAgo } from "./TimeAgo"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { resolveReport } from "@/app/actions"
import { useSnackbar } from "notistack"
import { UserBadge } from "./UserBadge"
import { useAuth } from "@clerk/nextjs"
import { StatsItem } from "./StatsItem"
import ReportGmailerrorredIcon from '@mui/icons-material/ReportGmailerrorred'; // SOLVED
import ReportIcon from '@mui/icons-material/Report'; // PENDING
import { borderRadius } from "@/constants/constants"

type Props = {
    reportID: string
    createdAt: string
    isSolved: boolean
    reason: ReportReason
    isJustPreview?: boolean
    postID?: string
    reportedBy?: string
    comment?: string
    commentSolvedBy?: string
    solvedByUserID?: string
}

export const ReportItem = ({ reportID, createdAt, isSolved, reason, isJustPreview, postID, reportedBy, comment, commentSolvedBy, solvedByUserID } : Props) => {

    const router = useRouter()
    const { enqueueSnackbar } = useSnackbar()
    const { userId } = useAuth()

    const [data, setData] = useState({
        solved: isSolved,
        solvedComment: commentSolvedBy || "",
        errMsg: "",
        solvedByUserID: solvedByUserID || ""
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

    const handleClick = () => {
        if(!isJustPreview) return
        router.push(`/app-dashboard/reports/${reportID}`)
    }

  return (
    <Box 
        sx={{ 
            cursor: isJustPreview ? "pointer" : "", 
            p: 1,
            borderRadius: borderRadius,
              "&:hover": {
                boxShadow: isJustPreview ? 3 : 0  
            }
        }}
        onClick={(e) => {
            e.stopPropagation()
            handleClick()
        }}
    >
        <Box display="flex" alignItems="center" justifyContent="space-between" flexDirection={{ xs: "column", sm: "row" }} gap={1}>
            <Box>
                <Typography fontWeight={600} fontSize={16}>{reason}</Typography>
                <TimeAgo date={new Date(createdAt)}/>
            </Box>
            <StatsItem
                color={isSolved ? "green" : "red"}
                icon={isSolved ? <ReportGmailerrorredIcon/> : <ReportIcon/> }
                mainTitle={isSolved ? "SOLVED" : "PENDING"}
                subTitle="Status"
            />
        </Box>

        {!isJustPreview && (
            <Box mt={2}>
                <Box mb={2}>
                    <Typography fontSize={12} fontWeight={600}>Comment from user:</Typography>
                    <Typography fontSize={12}>{comment || "there is no comment from user"}</Typography>
                </Box>

                <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                    <Box>
                        <Button
                            href={`/post/${postID}`}
                            target="_blank"
                            sx={{ display: "block", mb: 1 }}
                            size="small"
                            variant="outlined"
                        >
                            Show Reported Post
                        </Button>
                        <Box>
                            <Typography fontSize={12}>Reported by</Typography>
                            <UserBadge hideImg userID={reportedBy} />
                        </Box>
                    </Box>

                    {!data.solved && 
                        <Box>
                            <Button
                                sx={{ display: "block", mb: 1 }}
                                size="small"
                                variant="contained"
                                color="error"
                                onClick={() => handleResolve("delete_post")}
                            >
                                Delete post 
                            </Button>
                            <Button
                                size="small"
                                variant="contained"
                                color="success"
                                onClick={() => handleResolve("keep_post")}
                            >
                                Keep post
                            </Button>
                        </Box>
                    }

                </Box>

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

            </Box>
        )}
    </Box>
  );
};