import { AppDashboardWrapper } from "@/components/AppDashboardWrapper";
import { NotFound } from "@/components/NotFound"

export default async function ErrorIdNotFoundPage() {

  return (
    <AppDashboardWrapper>
        <NotFound 
            message="Error log with this ID was not found." 
            showBtn
            href="/app-dashboard/errors"
            btnTitle="Go to error list"
        />
    </AppDashboardWrapper>
  );
}
