import { ActivityList } from "@/components/ActivityList"
import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { IActivityWithID } from "@/interfaces/interfaces"
import { Activity } from "@/models/Activity"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Activity",
}

export default async function AppDashboardActivityPage() {

    const activityDB = await Activity.find()
        .lean<IActivityWithID[]>()
        .sort({ createdAt: -1 })
        .limit(5)

    const activity: IActivityWithID[] = activityDB.map(x => ({
        ...x,
        _id: x._id.toString(),
    }))

  return (
    <AppDashboardWrapper>
        <BreadcrumbsAdminPanel />
        <ActivityList initialActivity={activity} />
    </AppDashboardWrapper>
  );
}