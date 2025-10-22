"use client";

import { IReport } from "@/interfaces/interfaces"
import { Box, Button, Divider, Typography } from "@mui/material"
import { useState } from "react"
import { deleteSolvedReports, getReports } from "@/app/actions"
import { TimeAgo } from "./TimeAgo"
import { borderRadius } from "@/constants/constants"
import Link from "next/link"
import { useSnackbar } from "notistack"

type Props = {
    initialReports: IReport[]
}

export const ReportList = ({ initialReports } : Props) => {

    const { enqueueSnackbar } = useSnackbar()

    const [reports, setReports] = useState(initialReports)
    const [skip, setSkip] = useState(initialReports.length)
    const [loading, setLoading] = useState(false)
    const [noMore, setNoMore] = useState(false)

    const handleDeleteSolved = async() => {
        setLoading(true)
        const result = await deleteSolvedReports()
        if(result.success) {
            const newArr = reports.filter(x => !x.isSolved)
            setReports(newArr)
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

    const handleShowMore = async () => {
        setLoading(true)
        const result = await getReports(5, skip)
        if(result.success) {
            if (result.reports?.length === 0) {
                setLoading(false)
                setNoMore(true)
                return
            }
            setReports(prev => [...prev, ...result.reports || []])
            setSkip(prev => prev + (result.reports?.length || 0))
        }
        setLoading(false)
    }

  return (
    <Box>
        <Box>
            {reports.length === 0 && <Typography fontWeight={600} textAlign="center">No new reports</Typography>}
            {reports.map(x => 
                <Box key={x._id}>
                    <Box
                        component={Link}
                        href={`/app-dashboard/reports/${x._id}`}
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                        borderRadius={borderRadius}
                        sx={{
                            cursor: "pointer",
                            padding: 1,
                            textDecoration: "none",
                            "&:hover": {
                                boxShadow: 3,
                                bgcolor: "rgba(0,0,0,0.02)",
                            },
                        }}
                    >
                        <Box>
                            <Typography>{x.reason}</Typography>
                            <TimeAgo date={new Date(x.createdAt)} />
                        </Box>
                        <Typography
                            fontWeight={600}
                            color={x.isSolved ? "success.main" : "error.main"}
                        >
                            {x.isSolved ? "SOLVED" : "PENDING"}
                        </Typography>
                    </Box>
                    <Divider sx={{ my: 2 }}/>
                </Box>
            )}

            {reports.length > 0 &&
                <Box my={4} display="flex" alignItems={{ xs: "start", sm: "center" }} justifyContent="space-between" flexDirection={{ xs: "column", sm: "row" }} gap={2}>
                    <Button
                        variant="contained"
                        onClick={handleShowMore}
                        disabled={noMore}
                        loading={loading}
                        size="small"
                    >
                        {loading ? "Loading..." : "Show more"}
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleDeleteSolved}
                        loading={loading}
                        disabled={reports.filter(x => x.isSolved).length === 0}
                        size="small"
                        color="error"
                    >
                        Delete solved reports
                    </Button>
                </Box>
            }
        </Box> 
    </Box>
  )
}