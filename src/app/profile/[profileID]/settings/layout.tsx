import { ProfileSettingsNav } from "@/components/ProfileSettingsNav"
import { Box } from "@mui/material"
import React from "react"


export default function ProfileSettingsLayout({ children } : { children: React.ReactNode }) {
  return (
    <Box>
        <ProfileSettingsNav />
        <Box width={{ xs: "95%", sm: "70%", md: "40%", lg: "35%" }} mx="auto">
            {children} 
        </Box>
    </Box>
  );
}