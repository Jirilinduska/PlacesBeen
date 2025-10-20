import { UserSettings } from "@/components/UserSettings"
import { auth } from "@clerk/nextjs/server"
import { Box, Typography } from "@mui/material"
import { redirect } from "next/navigation"

type Props = {
    params: Promise<{ profileID: string }>
}

export default async function ProfileSettingsPage({ params } : Props) {
  const { userId } = await auth()
  const { profileID } = await params
  if(profileID !== userId) {
    redirect(`/profile/${profileID}`)
  }
  redirect(`/profile/${profileID}/settings/account`)
}