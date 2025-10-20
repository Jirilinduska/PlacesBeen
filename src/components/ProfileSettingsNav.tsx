"use client";

import { Box, Tab, Tabs } from "@mui/material"
import { useState } from "react"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"

export const ProfileSettingsNav = () => {

    const params = useParams()
    const pathname = usePathname()
    const profileID = params.profileID

    const getTabValueFromPath = (path: string): string => {
        if (path.includes("/maps")) return "2"
        return "1"
    }

    const [value, setValue] = useState(() => getTabValueFromPath(pathname))
  
    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
      setValue(newValue)
    }

  return (
    <Box display="flex" justifyContent="center" my={4}>
        <Tabs value={value} onChange={handleChange}>
        <Tab label="Account" value="1" LinkComponent={Link} href={`/profile/${profileID}/settings/account`} />
        <Tab label="Maps" value="2" LinkComponent={Link} href={`/profile/${profileID}/settings/maps`}  />
        </Tabs>
    </Box>
  );
};