import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { UserInfo } from "@/components/UserInfo"
import { IClerkUser, IUserRoles } from "@/interfaces/interfaces"
import { clerkClient } from "@clerk/nextjs/server"
import { notFound } from "next/navigation"

type Props = {
    params: Promise<{ userID: string }>
}

export default async function AppDashboardUserPage({ params } : Props) {

    const { userID } = await params
    
    let user
    try {
        const client = await clerkClient()
        user = await client.users.getUser(userID)
    } catch (error) {
        return notFound()
    }

    const userData: IClerkUser = {
        createdAt: user.createdAt,
        firstName: user.firstName,
        locked: user.locked,
        id: user.id,
        imageUrl: user.imageUrl,
        role: user.publicMetadata.role as IUserRoles ?? null,
        lastActiveAt: user.lastActiveAt,
        lastName: user.lastName,
        lastSignInAt: user.lastSignInAt,
        username: user.username
    }

  return (
    <AppDashboardWrapper>
        <BreadcrumbsAdminPanel />
        <UserInfo userData={userData} />
    </AppDashboardWrapper>
  );
}