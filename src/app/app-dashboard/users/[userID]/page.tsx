import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"
import { UserInfo } from "@/components/UserInfo"
import { IClerkUser, IUserRoles } from "@/interfaces/interfaces"
import { clerkClient } from "@clerk/nextjs/server"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { userID } = await params
    try {
      const client = await clerkClient()
      const user = await client.users.getUser(userID)
  
      const username = user.username  || userID
  
      return {
        title: `@${username} - user info`,
      }
    } catch {
      return {
        title: "User not found",
      }
    }
}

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