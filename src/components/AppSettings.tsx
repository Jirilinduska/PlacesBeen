import { Box } from "@mui/material"
import { IAppSettings } from "@/interfaces/interfaces"
import { AppSettingsBgImages } from "./AppSettingsBgImages"
import { AppSettingsUnusedImages } from "./AppSettingsUnusedImages"

type Props = {
    appSettings: IAppSettings
}

export const AppSettings = ({ appSettings } : Props) => {
  return (
    <Box>
        {/* Profile Bg Images */}
        <Box my={4}>
            <AppSettingsBgImages images={appSettings.profileBgImages} />
        </Box>

        {/* Scan unused images */}
        <Box my={4}>
            <AppSettingsUnusedImages lastScan={appSettings.unusedImagesLastScan} />
        </Box>

    </Box>
)}