"use client"

import { IErrorLog } from "@/interfaces/interfaces"
import { Box, Button, Divider, Typography } from "@mui/material"
import { useState } from "react"
import { ErrorLogItem } from "./ErrorLogItem"
import { deleteSolvedErrors, getErrorLogs } from "@/app/actions"
import { useSnackbar } from "notistack"


type Props = {
    initialErrors: IErrorLog[]
}

export const ErrorLogList = ({ initialErrors } : Props) => {

    const { enqueueSnackbar } = useSnackbar()
    const [errs, setErrs] = useState(initialErrors)
    const [skip, setSkip] = useState(initialErrors.length)
    const [loading, setLoading] = useState(false)
    const [noMore, setNoMore] = useState(false)


    const handleDeleteSolved = async() => {
        setLoading(true)
        const result = await deleteSolvedErrors()
        if(result.success) {
            const newArr = errs.filter(x => !x.isSolved)
            setErrs(newArr)
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

    const handleShowMore = async () => {
        setLoading(true)
        const result = await getErrorLogs(5, skip)
        if(!result.success) {
            enqueueSnackbar(result.errMsg, { variant: "error" })
            setLoading(false)
            return
        } else {
            if (result.errs.length === 0) {
                setLoading(false)
                setNoMore(true)
                return
            }
            setErrs(prev => [...prev, ...result.errs || []])
            setSkip(prev => prev + (result.errs.length || 0))
            setLoading(false)
        }
    }

  return (
    <Box>
        {errs.length === 0 && <Typography fontWeight={600} textAlign="center">No new errors</Typography>}
        {errs.map(x => 
            <Box key={x._id}>
                <ErrorLogItem 
                    _id={x._id || ""}
                    createdAt={x.createdAt}
                    env={x.env}
                    message={x.message}
                    action={x.context.action}
                    component={x.context.component}
                    input={x.context.input}
                    route={x.context.route}
                    url={x.context.url}
                    userID={x.context.userID}
                    isSolved={x.isSolved}
                />
                <Divider sx={{ my: 2 }}/>
            </Box>
        )}

        {errs.length > 0 &&
                <Box my={4} display="flex" alignItems={{ xs: "start", sm: "center" }} justifyContent="space-between" flexDirection={{ xs: "column", sm: "row" }} gap={2}>
                    <Button
                        variant="contained"
                        onClick={handleShowMore}
                        disabled={noMore}
                        loading={loading}
                        sx={{ mt: 2 }}
                        size="small"
                    >
                        {loading ? "Loading..." : "Show more"}
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleDeleteSolved}
                        loading={loading}
                        disabled={errs.filter(x => x.isSolved).length === 0}
                        size="small"
                        color="error"
                    >
                        Delete solved error logs
                    </Button>
                </Box>
            }
    </Box> 
  );
};