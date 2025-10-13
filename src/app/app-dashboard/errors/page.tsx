import { getErrorLogs } from "@/app/actions"
import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { ErrorLogList } from "@/components/ErrorLogList"
import { Typography } from "@mui/material"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Error Logs",
}

export default async function AppDashboardErrorsPage() {
    const result = await getErrorLogs(5, 0)
  
    if (!result.success) {
      return (
        <AppDashboardWrapper>
          <Typography color="error">{result.errMsg}</Typography>
        </AppDashboardWrapper>
      )
    }
  
    return (
      <AppDashboardWrapper>
        <BreadcrumbsAdminPanel />
        <ErrorLogList initialErrors={result.errs} />
      </AppDashboardWrapper>
    )
  }
  