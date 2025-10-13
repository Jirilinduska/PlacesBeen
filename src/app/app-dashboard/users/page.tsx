import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { StatsItem } from "@/components/StatsItem"
import { UsersList } from "@/components/UsersList"
import { IClerkUser, IUserRoles } from "@/interfaces/interfaces"
import { clerkClient } from "@clerk/nextjs/server"
import { Box, Typography } from "@mui/material"
import { Metadata } from "next"
import GroupIcon from '@mui/icons-material/Group';
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"

export const metadata: Metadata = {
  title: "Users",
}

export default async function AppDashboardUsersPage() {

  const client = await clerkClient()
  const usersCount = await client.users.getCount()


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
        <BreadcrumbsAdminPanel />

        <Box my={2} display="flex" alignItems="center" gap={2} flexWrap="wrap">
          <StatsItem
            color="blue"
            subTitle="Users"
            mainTitle={usersCount.toString()}
            icon={<GroupIcon/>}
          />
        </Box>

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