"use client";

import { ISubTask, ITask, TaskState } from "@/interfaces/interfaces"
import { Box, Button, Checkbox, Divider, Drawer, IconButton, TextField, Tooltip, Typography } from "@mui/material"
import { useState } from "react"
import { borderRadius } from "@/constants/constants"
import { AdminTaskPriority } from "./AdminTaskPriority"
import PushPinIcon from '@mui/icons-material/PushPin';
import { changeAdminTaskState, checkSubTask, createSubTask, deleteAdminTask, togglePinnedAdminTask } from "@/app/actions"
import { AdminTaskState } from "./AdminTaskState"
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { ButtonWithModal } from "./ButtonWithModal"
import { useSnackbar } from "notistack"
import { AdminTaskStateInfo } from "./AdminTaskStateInfo"
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import AddIcon from '@mui/icons-material/Add';
import { getRandomID } from "@/helpers/getRandomID"
import SaveIcon from '@mui/icons-material/Save';

type Props = {
    data: ITask
}

const label = { inputProps: { 'aria-label': 'Checkbox demo' } }

export const AdminTaskItem = ({ data } : Props) => {

    const { enqueueSnackbar } = useSnackbar()

    const [item, setItem] = useState<ITask>(data)
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [isDeleted, setIsDeleted] = useState(false)
    const [newSubTask, setNewSubTask] = useState<ISubTask>()
    const [showNewSubTask, setShowNewSubTask] = useState(false)

    const subTasksTotal = item.subtasks.length
    const subTasksDone = item.subtasks.filter(x => x.done).length
    const subTasksToDo = item.subtasks.filter(x => !x.done).length

    const toggleLoading = () => setLoading(prev => !prev)


    const togglePinned = async() => {
        const result = await togglePinnedAdminTask(item._id)
        if(result.success) {
            setItem((prev) => ({...prev, pinned: !prev.pinned}))
        }
    }

    // CHANGE TASK STATE
    const handleTaskState = async(newState: TaskState) => {
        toggleLoading()
        const result = await changeAdminTaskState(item._id, newState)
        if(result.success) {
            setItem((prev) => ({...prev, state: newState}))
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        toggleLoading()
    }

    // DELETE THIS ADMIN TASK
    const handleDelete = async() => {
        toggleLoading()
        const result = await deleteAdminTask(item._id)
        if(result.success) {
            setIsDeleted(true)
            enqueueSnackbar(`Task ${item.title} deleted`, { variant: "success" })
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        toggleLoading()
    }

    // ADD NEW SUB TASK
    const handleAddSubTaskClick = () => {
        setNewSubTask({
            done: false,
            title: ""
        })
        setShowNewSubTask(true)
    }

    // CANCEL NEW SUB TASK
    const handleCancelSubtask = () => {
        setNewSubTask({ title: "", done: false })
        setShowNewSubTask(false)
    }

    // SAVE NEW SUB TASK
    const handleSaveSubTask = async() => {
        toggleLoading()
        if(!newSubTask) return 
        const result = await createSubTask(item._id, newSubTask)
        if(result.success) {
            setItem((prev) => ({...prev, subtasks: [...prev.subtasks, result.createdTask]}))
            enqueueSnackbar("Saved", { variant: "success" })
            handleCancelSubtask()
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        toggleLoading()
    }

    // CHECK SUB TASK
    const handleCheckSubTask = async(event: React.ChangeEvent<HTMLInputElement>, isChecked: boolean, subTaskID: string) => { 
        const result = await checkSubTask(item._id, subTaskID)
        if(result.success) {
            setItem((prev) => ({
                ...prev,
                subtasks: prev.subtasks.map((sub) =>
                  sub._id === subTaskID ? { ...sub, done: isChecked } : sub
                ),
            }))
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        } 
    }

    if(isDeleted) return null

  return (
    <Box 
        sx={{ cursor: "pointer" }} 
        p={2} 
        boxShadow={3} 
        borderRadius={borderRadius} 
        mb={2}
    >
          <Box 
            sx={{ cursor: "pointer" }} 
            onClick={() => setOpen(true)}
            display="flex"
            alignItems={{ xs: "start", sm: "center" }}
            justifyContent="space-between"
            flexDirection={{ xs: "column", sm: "row" }}
        >
            <Box>
                <Box display="flex" alignItems="center" gap={2}>
                    <Typography fontWeight={600}>{item.title}</Typography>
                    <AdminTaskPriority itemPriority={item.priority} />
                </Box>

                <Box display="flex" gap={1}>
                    <Typography fontSize={12}>Subtasks:</Typography>
                    <Typography fontSize={12}>{subTasksTotal > 0 ? `${subTasksDone}/${subTasksTotal}` : 0}</Typography>
                </Box>
            </Box>

            <AdminTaskState stateValue={item.state} />
        </Box>

        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
            <Box width={{ xs: "80vw", md: 700, lg: 900 }} p={3} onClick={(e) => e.stopPropagation()}  gap={2}>

                <Typography 
                    fontWeight={600} 
                    fontSize={{ xs: 16, sm: 20 }}
                    mb={4}
                >
                    {item.title}
                </Typography>

                <Box mb={4} display="flex" alignItems="center" justifyContent="space-between">
                    <AdminTaskPriority itemPriority={item.priority} />
                    <AdminTaskState stateValue={item.state} />
                </Box>

                {item.description && 
                    <>
                        <Divider sx={{ mb: 2 }} />

                        <Typography 
                            fontWeight={600}
                            fontSize={{ xs: 14, sm: 16 }}
                            mb={1}
                        >
                            Description
                        </Typography>

                        <Typography     
                            fontSize={{ xs: 12, sm: 14 }}
                            mb={2}
                        >
                            {item.description}
                        </Typography>
                    </>
                }


                <Divider sx={{ mb: 1 }} />

                <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Typography 
                        fontWeight={600}
                        fontSize={{ xs: 14, sm: 16 }}
                        mb={1}
                    >
                        Checklist
                    </Typography>
                    {showNewSubTask
                        ? (
                            <Box display="flex" alignItems="center" gap={0.5}>
                                <Button
                                    color="success"
                                    size="small"
                                    variant="contained"
                                    startIcon={<SaveIcon/>}
                                    onClick={handleSaveSubTask}
                                >
                                    Save
                                </Button>
                                <Button
                                    color="error"
                                    size="small"
                                    variant="contained"
                                    startIcon={<CancelIcon/>}
                                    onClick={handleCancelSubtask}
                                >
                                    Cancel
                                </Button>
                            </Box>
                        )
                        : (
                            <Button
                                color="info"
                                size="small"
                                variant="contained"
                                startIcon={<AddIcon/>}
                                onClick={handleAddSubTaskClick}
                                disabled={item.state === "DONE" || item.state === "CANCELED"}
                            >
                                Add
                            </Button>
                        )
                    
                    }
                </Box>

                <Box mb={4}>

                    {showNewSubTask && newSubTask && (
                        <Box my={2}>
                            <TextField
                                value={newSubTask.title}
                                onChange={(e) =>
                                    setNewSubTask((prev) => ({
                                      ...(prev ?? { id: getRandomID(), done: false, title: "" }),
                                      title: e.target.value,
                                    }))
                                }
                                size="small"
                                fullWidth
                                label="New sub task title"
                                focused
                            />
                        </Box>
                    )}

                    {item.subtasks.length === 0 ? (
                        <Typography fontSize={12}>No items</Typography>
                    ) : (
                        <>
                        {item.subtasks
                            .sort((a, b) => Number(a.done) - Number(b.done))
                            .map((x, i) => (
                            <Box key={x._id} display="flex" alignItems="center">
                                 <Checkbox 
                                    {...label} 
                                    checked={x.done} 
                                    size="small" 
                                    onChange={(e, checked) => handleCheckSubTask(e, checked, x._id!)}
                                    disabled={item.state === "CANCELED" || item.state === "DONE" || item.state === "TODO"}
                                />
                                <Typography fontSize={{ xs: 12, sm: 14 }} sx={{ textDecoration: x.done ? "line-through" : "none" }}>
                                    {x.title}
                                </Typography>
                            </Box>
                            ))}
                        </>
                    )}
                </Box>

                {item.finishedAt && item.finishedBy && (
                    <>
                        <Divider sx={{ mb: 1 }} />
                        <Box display="flex" alignItems="center" gap={2}>
                            <CheckCircleIcon />
                            <AdminTaskStateInfo taskState="DONE" createdAt={item.finishedAt} userId={item.createdBy} />
                        </Box>
                    </>
                )}

                {item.canceledAt && item.canceledBy && (
                    <>
                        <Divider sx={{ mb: 1 }} />
                        <Box display="flex" alignItems="center" gap={2}>
                            <CancelIcon />
                            <AdminTaskStateInfo taskState="CANCELED" createdAt={item.canceledAt} userId={item.canceledBy} />
                        </Box>
                    </>
                )}

                {item.startedAt && item.startedBy && (
                    <>
                        <Divider sx={{ mb: 1 }} />
                        <Box display="flex" alignItems="center" gap={2}>
                            <PlayArrowIcon />
                            <AdminTaskStateInfo taskState="IN_PROGRESS" createdAt={item.startedAt} userId={item.startedBy} />
                        </Box>
                    </>
                )}


                <Divider sx={{ mb: 1 }} />
                <Box display="flex" alignItems="center" gap={2}>
                    <AssignmentIndIcon />
                    <AdminTaskStateInfo taskState="TODO" createdAt={item.createdAt} userId={item.createdBy} />
                </Box>

                <Divider sx={{ my: 1 }} />

                <Box display="flex" flexDirection={{ xs: "column", sm: "row" }} alignItems={{ xs: "start", sm: "center" }} gap={{ xs: 2, sm: 0 }} justifyContent="space-between">

                    <Box display="flex" flexDirection={{ xs: "column", sm: "row" }} alignItems={{ xs: "start", sm: "center" }} gap={2}>

                        {item.state === "TODO" && (
                            <Button
                                variant="contained"
                                size="small"
                                startIcon={<PlayArrowIcon/>}
                                color="info"
                                onClick={() => handleTaskState("IN_PROGRESS")}
                                loading={loading}
                            >
                                Start task
                            </Button>
                        )}

                        {item.state === "IN_PROGRESS" && (
                            <Button
                                variant="contained"
                                size="small"
                                color="success"
                                startIcon={<CheckCircleIcon/>}
                                onClick={() => handleTaskState("DONE")}
                                loading={loading}
                                disabled={item.subtasks.filter(x => !x.done).length > 0}
                            >
                                Finish task
                            </Button>
                        )}

                        {item.state === "IN_PROGRESS" && (
                            <Button
                                variant="contained"
                                size="small"
                                color="error"
                                startIcon={<CancelIcon/>}
                                onClick={() => handleTaskState("CANCELED")}
                                loading={loading}
                            >
                                Cancel task
                            </Button>
                        )}
                    </Box>
                    <ButtonWithModal
                        btnTitle="Delete Task"
                        color="error"
                        modalTitle="Delete this task?"
                        onDelete={handleDelete}
                        icon={<DeleteForeverIcon/>}
                        loading={loading}
                    />
                </Box>
            </Box>
        </Drawer>
    </Box>
  );
};