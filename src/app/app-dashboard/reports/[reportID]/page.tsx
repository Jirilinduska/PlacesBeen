import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { ReportItem } from "@/components/ReportItem"
import { IReport } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Report } from "@/models/Report"
import { Box } from "@mui/material"
import { notFound } from "next/navigation"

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
      <Box>
        {report && 
            <ReportItem
                reportID={report._id}
                createdAt={report.createdAt}
                isSolved={report.isSolved}
                reason={report.reason}
                postID={report.postID}
                reportedBy={report.reportedBy}
                comment={report.comment}
                commentSolvedBy={report.commentSolvedBy}
                solvedByUserID={report.solvedBy}
            />
        }
      </Box>   

    </AppDashboardWrapper>
  );
}