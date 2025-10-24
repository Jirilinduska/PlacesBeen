import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { GlobalNotifications } from "@/components/GlobalNotifications"
import { IGlobalNotification } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { GlobalNotification } from "@/models/GobalNotification"


export default async function AdminNotifsPage() {

    await connectDB()
    const resultDB = await GlobalNotification.find().lean<IGlobalNotification[]>()
    const result = resultDB.map((x) => ({
      _id: x._id!.toString(),
      title: x.title,
      message: x.message,
      createdBy: x.createdBy,
      createdAt: x.createdAt?.toISOString() ?? "",
      beenSent: x.beenSent
    }))

  return (
    <AppDashboardWrapper>
        <BreadcrumbsAdminPanel />
        <GlobalNotifications globalNotifs={result} />
    </AppDashboardWrapper>
  );
}