import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { IReport } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Report } from "@/models/Report"
import { notFound } from "next/navigation"
import { ReportInfo } from "@/components/ReportInfo"
import { Metadata } from "next"

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { reportID } = await params
  return {
    title: `Report ID: ${reportID}`,
}}

type Props = {
    params: Promise<{ reportID: string }>
}

export default async function AppDashboardReportIDPage({ params } : Props) {

    const { reportID } = await params
    await connectDB()
    const reportDB = await Report.findById(reportID).lean<IReport>()

    if(!reportDB) {
        return notFound()
    }

    const report = {
        ...reportDB,
        _id: reportDB?._id.toString(),
        createdAt: reportDB?.createdAt.toString(),
        postID: reportDB?.postID.toString()
    }

  return (
    <AppDashboardWrapper>
      <BreadcrumbsAdminPanel />
      <ReportInfo
        isSolved={report.isSolved}
        reportID={report._id}
        reason={report.reason}
        commentFromUser={report.comment}
        reportedBy={report.reportedBy}
        solvedBy={report.solvedBy}
        commentSolvedBy={report.commentSolvedBy}
        reportedAt={report.createdAt}
        postID={report.postID}
      />
    </AppDashboardWrapper>
  );
}