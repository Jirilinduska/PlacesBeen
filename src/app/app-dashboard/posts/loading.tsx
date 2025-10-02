import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { Typography } from "@mui/material"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Users",
}

export default function AppDashboardPostsPageLoading() {
  return (
    <AppDashboardWrapper>
        <Typography mb={2} variant="h6" fontWeight={600}>Posts</Typography>
    </AppDashboardWrapper>
  );
}