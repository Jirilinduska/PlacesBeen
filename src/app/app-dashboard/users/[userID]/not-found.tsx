import { AppDashboardWrapper } from "@/components/AppDashboardWrapper";
import { NotFound } from "@/components/NotFound"

export default async function UserIdNotFoundPage() {

  return (
    <AppDashboardWrapper>
        <NotFound 
            message="User with this ID was not found." 
            showBtn
            href="/app-dashboard/users"
            btnTitle="Go to users list"
        />
    </AppDashboardWrapper>
  );
}
