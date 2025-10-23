"use client"

import { IActivityWithID } from "@/interfaces/interfaces"
import { Box, Button } from "@mui/material"
import { useState } from "react"
import { ActivityItem } from "./ActivityItem"
import { deleteOldActivities, getActivities } from "@/app/actions"
import { useSnackbar } from "notistack"
import { ButtonWithModal } from "./ButtonWithModal"
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import NothingToSeeHere from "./NothingToSeeHere"

type Props = {
    initialActivity: IActivityWithID[]
}

export const ActivityList = ({ initialActivity } : Props) => {

    const { enqueueSnackbar } = useSnackbar()
    const [activity, SetActivity] = useState(initialActivity)
    const [skip, setSkip] = useState(initialActivity.length)
    const [loading, setLoading] = useState(false)
    const [noMore, setNoMore] = useState(false)

    const handleShowMore = async () => {
        setLoading(true)
        const result = await getActivities(5, skip)
        if(!result.success) {
            setLoading(false)
            enqueueSnackbar(result.errMsg, { variant: "error" })
            return
        }

        if(result.success) {
            if (result.activities?.length === 0) {
                setLoading(false)
                setNoMore(true)
                return
            }
            SetActivity(prev => [...prev, ...result.activities || []])
            setSkip(prev => prev + (result.activities?.length || 0))
        }
        setLoading(false)
    }

    const handleDelete = async() => {
        setLoading(true)
        const result = await deleteOldActivities()
        if(result.success) {
            enqueueSnackbar("Activities deleted", { variant: "success" })
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

  return (
    <Box>

        <Box display="flex" justifyContent="flex-end" mb={4}>
            <ButtonWithModal
                btnTitle="Delete old activities"
                color="error"
                modalTitle="Are you sure?"
                onDelete={handleDelete}
                loading={loading}
                icon={<DeleteForeverIcon/>}
            />
        </Box>

        {activity.length === 0 && <NothingToSeeHere />}

        {activity.map(x => 
            <ActivityItem
                key={x._id}
                data={x}
            />
        )}

        <Button
            variant="contained"
            onClick={handleShowMore}
            disabled={noMore}
            loading={loading}
            sx={{ mt: 2 }}
        >
            {loading ? "Loading..." : "Show more"}
        </Button>
    </Box> 
  );
};