import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { GlobalNotifications } from "@/components/GlobalNotifications"


export default function AdminNotifsPage() {
  return (
    <AppDashboardWrapper>
        <BreadcrumbsAdminPanel />
        <GlobalNotifications />
    </AppDashboardWrapper>
  );
}