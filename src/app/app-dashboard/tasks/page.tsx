import { AdminTasksList } from "@/components/AdminTasksList"
import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { ITask } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { AdminTask } from "@/models/AdminTask"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Tasks",
}

export default async function AdminTaskPage() {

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
        <BreadcrumbsAdminPanel />
        <AdminTasksList initialArr={tasks} />
    </AppDashboardWrapper>
  );
}