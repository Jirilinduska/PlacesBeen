import { AdminTasksList } from "@/components/AdminTasksList"
import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { ITask } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { AdminTask } from "@/models/AdminTask"
import { Typography } from "@mui/material"


export default async function ComponentName() {

    await connectDB()

    const tasksDB = await AdminTask
      .find()
      .sort({ pinned: 1 })
      .lean<ITask[]>()

    const tasks = tasksDB.map((x: ITask) => ({
      ...x,
      _id: x._id.toString(),
      subtasks: x.subtasks?.map(sub => ({
        ...sub,
        _id: sub._id?.toString(),
      })) || []
    }))
    

  return (
    <AppDashboardWrapper>
        <Typography mb={2} variant="h6" fontWeight={600}>Tasks</Typography>
        <AdminTasksList initialArr={tasks} />
    </AppDashboardWrapper>
  );
}