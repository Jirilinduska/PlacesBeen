import { permanentRedirect } from "next/navigation"

type Props = {
    params: Promise<{ profileID: string }>
}

export default async function ProfilePage({ params }: Props) {
    const { profileID } = await params
    permanentRedirect(`/profile/${profileID}/been`)
}
