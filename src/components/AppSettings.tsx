"use client"

import { Box } from "@mui/material"
import { AppDashboardItem } from "./AppDashboardItem"
import { IAppSettings } from "@/interfaces/interfaces"
import EngineeringIcon from '@mui/icons-material/Engineering';
import { useState } from "react"
import { AppDashboardWrapper } from "./AppDashboardWrapper"
import { AppSettingsBgImages } from "./AppSettingsBgImages"

type Props = {
    appSettings: IAppSettings
}

export const AppSettings = ({ appSettings } : Props) => {

    const [data, setData] = useState<IAppSettings>(appSettings)

  return (
    <AppDashboardWrapper>
        
        <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">

            <AppDashboardItem 
                buttonText={data.maintenance ? "Turn Off" : "Turn On"}
                icon={<EngineeringIcon />}
                subTitle="Maintenance Mode"
                mainTitle={data.maintenance ? "ON" : "OFF"}
            />
            
            <AppDashboardItem 
                buttonText={data.maintenance ? "Turn Off" : "Turn On"}
                icon={<EngineeringIcon />}
                subTitle="Maintenance Mode"
                mainTitle={data.maintenance ? "ON" : "OFF"}
            />

        </Box>

        {/* Profile Bg Images */}
        <Box my={4}>
            <AppSettingsBgImages images={appSettings.profileBgImages} />
        </Box>

    </AppDashboardWrapper>
)}