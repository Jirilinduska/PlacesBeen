import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { UsersList } from "@/components/UsersList"
import { IClerkUser, IUserRoles } from "@/interfaces/interfaces"
import { clerkClient } from "@clerk/nextjs/server"
import { Typography } from "@mui/material"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Users",
}

export default async function AppDashboardUsersPage() {

  const client = await clerkClient()
  const usersClerk = (await client.users.getUserList({
    limit: 5,
  }))
    .data
    .sort((a,b) => b.lastActiveAt! - a.lastActiveAt!)

  const users: IClerkUser[] = usersClerk.map((x) => ({
    id: x.id,
    banned: x.banned,
    createdAt: x.createdAt,
    locked: x.locked,
    firstName: x.firstName,
    imageUrl: x.imageUrl,
    lastActiveAt: x.lastActiveAt,
    role: x.publicMetadata.role as IUserRoles ?? null,
    lastName: x.lastName,
    lastSignInAt: x.lastSignInAt,
    username: x.username,
  }))

  return (
    <AppDashboardWrapper>
        <Typography mb={2} variant="h6" fontWeight={600}>Users</Typography>
        <UsersList 
          initialUsers={users} 
          inputUserIDClerk
          inputUserIDMongo
          inputUsername
          showLastTimeActive
          redirectTo="userinfo"
        />
    </AppDashboardWrapper>
  );
}