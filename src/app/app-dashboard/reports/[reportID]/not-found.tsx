import { AppDashboardWrapper } from "@/components/AppDashboardWrapper";
import { NotFound } from "@/components/NotFound"

export default async function ReportIdNotFoundPage() {

  return (
    <AppDashboardWrapper>
        <NotFound 
            message="Report with this ID was not found." 
            showBtn
            href="/app-dashboard/reports"
            btnTitle="Go to reports list"
        />
    </AppDashboardWrapper>
  );
}
