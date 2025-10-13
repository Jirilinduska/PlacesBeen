import { getAdminAppSettings } from "@/app/actions"
import { Box, Typography } from "@mui/material"
import { AppSettings } from "@/components/AppSettings"
import { Metadata } from "next"
import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"

export const metadata: Metadata = {
    title: "App Settings",
}
  
export default async function AppDashboardSettingsPage() {

    const result = await getAdminAppSettings()

    if(result.success) return (
        <AppDashboardWrapper>
            <BreadcrumbsAdminPanel />
            <AppSettings appSettings={result.appSettings} />
        </AppDashboardWrapper>
    ) 

    return (
        <Box border="1px solid black" width="100%" mx={2} p={2} color="black">
            <Typography>{result.errMsg}</Typography>
        </Box>
    )
}