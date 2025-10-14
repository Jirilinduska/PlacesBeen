import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { ReportList } from "@/components/ReportList"
import { IReport } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Report } from "@/models/Report"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Reports",
}

export default async function AppDashboardReportsPage() {

    await connectDB()
    const reportsDB = await Report.find()
        .select("_id reason isSolved createdAt") 
        .lean<IReport[]>()
        .sort({ isSolved: 1, createdAt: -1 })
        .limit(5)

    const reports = reportsDB.map(x => ({
        ...x,
        _id: x._id.toString(),
        createdAt: x.createdAt.toString()
    }))

  return (
    <AppDashboardWrapper>
      <BreadcrumbsAdminPanel />
      <ReportList initialReports={reports} />
    </AppDashboardWrapper>
  );
}