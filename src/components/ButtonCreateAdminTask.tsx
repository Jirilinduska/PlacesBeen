"use client";

import { createAdminTask } from "@/app/actions"
import { ITask, TaskPriority } from "@/interfaces/interfaces"
import { Box, Button, FormControl, InputLabel, MenuItem, Modal, Select, SelectChangeEvent, TextField, Typography } from "@mui/material"
import { useSnackbar } from "notistack"
import { useState } from "react"
import AddIcon from '@mui/icons-material/Add';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: "95%", sm: 400 },
    px: { xs: 2, sm: 4 },
    py: 4,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
}

type Props = {
    addTask: (newTask: ITask) => void
}

export const ButtonCreateAdminTask = ({ addTask } : Props) => {


    const { enqueueSnackbar } = useSnackbar()
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)

    const [taskData, setTaskData] = useState({
        title: "",
        description: "",
    })

    const [taskPriority, setTaskPriority] = useState<TaskPriority>("LOW")

    const onClose = () => setOpen(false)

    const handleChange = (event: SelectChangeEvent) => {
        setTaskPriority(event.target.value as TaskPriority)
    }

    const onSubmit = async() => {
        setLoading(true)
        const result = await createAdminTask(taskData.title, taskData.description, taskPriority)
        if(result.success) {
            addTask(result.createdTask)
            enqueueSnackbar("Task created", { variant: "success" })
            setTaskData({ description: "", title: "" })
            onClose()
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

  return (
    <>
        <Button
            onClick={() => setOpen(true)}
            variant="contained"
            size="small"
            color="success"
            startIcon={<AddIcon/>}
        >
            New Task
        </Button>

        <Modal open={open} onClose={onClose}>
            <Box sx={style}>
                <Typography fontWeight={600} color="black" textAlign="center">Create new task</Typography>

                <TextField 
                    value={taskData.title}
                    label="Task title"
                    fullWidth
                    size="small"
                    required
                    onChange={(e) => setTaskData((prev) => ({...prev, title: e.target.value}))}
                    sx={{ my: 2 }}
                />

                <TextField 
                    value={taskData.description}
                    onChange={(e) => setTaskData((prev) => ({...prev, description: e.target.value}))}
                    size="small" 
                    label="Description" 
                    multiline 
                    rows={2} 
                    fullWidth 
                    sx={{ mb: 2 }}
                />

                <FormControl fullWidth>
                    <InputLabel>Priority</InputLabel>
                    <Select
                        value={taskPriority}
                        label="Priority"
                        onChange={handleChange}
                    >
                        <MenuItem value="LOW">Low</MenuItem>
                        <MenuItem value="MEDIUM">Medium</MenuItem>
                        <MenuItem value="HIGH">High</MenuItem>
                    </Select>    
                </FormControl>

                <Box display="flex" alignItems="center" justifyContent="space-between" gap={2} mt={4}>
                    <Button
                        fullWidth
                        color="success"
                        variant="contained"
                        onClick={onSubmit}
                        loading={loading}
                    >
                        Create
                    </Button>
                    <Button
                        fullWidth
                        color="error"
                        variant="outlined"
                        onClick={onClose}
                        loading={loading}
                    >
                        Cancel
                    </Button>
                </Box>
            </Box>
        </Modal>
    </>
  );
};