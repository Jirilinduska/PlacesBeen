import { redirect } from "next/navigation"

type Props = {
    params: Promise<{ profileID: string }>
  }

export default async function SettingsPage({ params } : Props) {
    const { profileID } = await params
    return redirect(`/profile/${profileID}/settings/account`)
}