"use client";

import { ITask } from "@/interfaces/interfaces"
import { Box, Divider, Typography } from "@mui/material"
import { useState } from "react"
import { AdminTaskItem } from "./AdminTaskItem"
import { ButtonCreateAdminTask } from "./ButtonCreateAdminTask"

const order = ["HIGH", "MEDIUM", "LOW"]

export const AdminTasksList = ({ initialArr } : { initialArr: ITask[] }) => {

    const [tasks, setTasks] = useState<ITask[]>(initialArr)

    const pushToArray = (newTask: ITask) => {
        setTasks((prev) => [...prev, newTask])
    }

    const toDoTasks = tasks
        .filter(x => x.state === "TODO")
        .sort((a, b) => {
            if (a.pinned !== b.pinned) return Number(b.pinned) - Number(a.pinned)
            return order.indexOf(a.priority) - order.indexOf(b.priority)
        })

    const finishedTasks = tasks
        .filter(x => x.state === "DONE")

    const inProgressTasks = tasks
        .filter(x => x.state === "IN_PROGRESS")
        .sort((a, b) => {
            if (a.pinned !== b.pinned) return Number(b.pinned) - Number(a.pinned)
            return order.indexOf(a.priority) - order.indexOf(b.priority)
        })

    const canceledTasks = tasks
        .filter(x => x.state === "CANCELED")
        .sort((a, b) => {
            if (a.pinned !== b.pinned) return Number(b.pinned) - Number(a.pinned)
            return order.indexOf(a.priority) - order.indexOf(b.priority)
        })


  return (
    <Box>
        <Box display="flex" justifyContent="flex-end" mb={2}>
            <ButtonCreateAdminTask addTask={pushToArray} />
        </Box>

        <Typography mb={2} fontWeight={600}>In Progress ({inProgressTasks.length})</Typography>

        {inProgressTasks.length === 0
            ? <Typography fontSize={12}>No ongoing tasks</Typography>
            : (
                <>
                    {inProgressTasks.map((x) => (
                        <AdminTaskItem 
                            key={x._id} 
                            data={x} 
                        /> 
                    ))}
                </>
            )
        }

        <Divider sx={{ my: 4 }}/>

        <Typography mb={2} fontWeight={600}>Not Started ({toDoTasks.length})</Typography>

        {toDoTasks.length === 0
            ? <Typography fontSize={12}>No unstarted tasks</Typography>
            : (
                <>
                    {toDoTasks.map((x) => (
                        <AdminTaskItem 
                            key={x._id} 
                            data={x} 
                        /> 
                    ))}
                </>
            )
        }

        <Divider sx={{ my: 4 }}/>

        <Typography mb={2} fontWeight={600}>Finished ({finishedTasks.length})</Typography>

        {finishedTasks.length === 0
            ? <Typography fontSize={12}>No finished tasks</Typography>
            : (
                <>
                    {finishedTasks.map((x) => (
                        <AdminTaskItem 
                            key={x._id} 
                            data={x} 
                        /> 
                    ))}
                </>
            )
        }

        <Divider sx={{ my: 4 }}/>

        <Typography mb={2} fontWeight={600}>Canceled ({canceledTasks.length})</Typography>

        {canceledTasks.length === 0
            ? <Typography fontSize={12}>No canceled tasks</Typography>
            : (
                <>
                    {canceledTasks.map((x) => (
                        <AdminTaskItem 
                            key={x._id} 
                            data={x} 
                        /> 
                    ))}
                </>
            )
        }

        <Divider sx={{ my: 4 }}/>

    </Box>
  );
};