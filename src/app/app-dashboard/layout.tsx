
import { redirect } from "next/navigation"
import { Box } from "@mui/material"
import AppDashboardNav from "@/components/AppDashboardNav"
import { isAdminHelper } from "@/helpers/isAdmin"

type Props = {
    children: React.ReactNode
}

export default async function AppDashboardLayout({ children } : Props ) {

    const { isAdmin } = await isAdminHelper(true)
    // TODO - tady ne redirect, ale notfound()
    if(!isAdmin) redirect("/")

  return (
    <Box bgcolor="white" minHeight="100vh" py={16}>
        <Box display="flex" flexDirection={{ xs: "column", lg: "row" }} gap={{ xs: 4, lg: 0 }}>
            <AppDashboardNav />
            {children}
        </Box>
    </Box>
  )
}