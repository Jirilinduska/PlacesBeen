import { CircularProgress, Box } from "@mui/material"

export default function SettingsLoadingPage() {
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      height="100vh"
    >
      <CircularProgress />
    </Box>
  )
}
