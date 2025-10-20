"use client"

import { Box, Tab, Tabs } from "@mui/material"
import { SettingsProfile } from "./SettingsProfile"
import { SettingsMaps } from "./SettingsMaps"
import { useState } from "react"

export const UserSettings = () => {

  const [value, setValue] = useState('1')

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  }

  return (
    <Box width={{ xs: "100%", sm: "70%", md: "30%" }} my={6}>

      <Box display="flex" justifyContent="center" mb={10}>
        <Tabs value={value} onChange={handleChange}>
          <Tab label="Profile" value="1" />
          <Tab label="Maps" value="2" />
        </Tabs>
      </Box>

        {value === "1" && <SettingsProfile />}
        {value === "2" && <SettingsMaps />}

    </Box>
  );
};