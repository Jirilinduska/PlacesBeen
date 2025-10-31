import { requireAuth } from "@/helpers/requireAuth"
import { redirect } from "next/navigation"

type Props = {
  params: Promise<{ profileID: string }>
}

export default async function AchievementsPage({ params } : Props) {
  const { profileID } = await params
  const userId = await requireAuth()
  if(userId !== profileID) {
    redirect(`/profile/${profileID}`)
  }
  return null
}