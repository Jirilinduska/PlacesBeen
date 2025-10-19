import { AppDashboardWrapper } from "@/components/AppDashboardWrapper"
import { StatsItem } from "@/components/StatsItem"
import { UsersList } from "@/components/UsersList"
import { IClerkUser, ISearchClerkUsers, IUserRoles } from "@/interfaces/interfaces"
import { clerkClient } from "@clerk/nextjs/server"
import { Box } from "@mui/material"
import { Metadata } from "next"
import GroupIcon from '@mui/icons-material/Group';
import BreadcrumbsAdminPanel from "@/components/BreadcrumbsAdminPanel"

export const metadata: Metadata = {
  title: "Users"
}

export default async function AppDashboardUsersPage() {

  const client = await clerkClient()
  const usersCount = await client.users.getCount()
  const usersClerk = (await client.users.getUserList({
    limit: 5,
  }))
    .data
    .sort((a,b) => b.lastActiveAt! - a.lastActiveAt!)

  const users: ISearchClerkUsers[] = usersClerk.map((x) => ({
    id: x.id,
    locked: x.locked,
    imageUrl: x.imageUrl,
    lastActiveAt: x.lastActiveAt,
    role: x.publicMetadata.role as IUserRoles ?? null,
    username: x.username ?? "",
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
          inputUsername
          showLastTimeActive
          redirectTo="userinfo"
        />
    </AppDashboardWrapper>
  );
}