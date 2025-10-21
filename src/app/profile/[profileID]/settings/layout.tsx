import { ProfileSettingsNav } from "@/components/ProfileSettingsNav"
import { auth } from "@clerk/nextjs/server"
import { Box } from "@mui/material"
import { redirect } from "next/navigation"
import React from "react"

type Props = {
  children: React.ReactNode
  params: Promise<{ profileID: string }>
}


export default async function ProfileSettingsLayout({ children, params } : Props) {
    const { userId } = await auth() 
    const { profileID } = await params  
    if (profileID !== userId) {
      redirect(`/profile/${profileID}`)
    }
  return (
    <Box>
        <ProfileSettingsNav />
        <Box width={{ xs: "95%", sm: "70%", md: "40%", lg: "35%" }} mx="auto">
            {children} 
        </Box>
    </Box>
  );
}