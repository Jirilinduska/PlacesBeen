"use client"

import { Box, Divider, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material"
import DashboardIcon from '@mui/icons-material/Dashboard';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupIcon from '@mui/icons-material/Group';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { useRouter } from "next/navigation"
import { Menu } from "@mui/icons-material"
import { useState } from "react"

const navItems = [
  { id: 1, title: "App Dashboard", icon: <DashboardIcon/>, navPath: "/app-dashboard" },
  { id: 2, title: "Users", icon: <GroupIcon/>, navPath: "/app-dashboard/users" },
  { id: 3, title: "Posts", icon: <DynamicFeedIcon/>, navPath: "/app-dashboard/posts" },
  { id: 4, title: "Activity", icon: <AccessTimeIcon/>, navPath: "/app-dashboard/activity" },
  { id: 5, title: "Reports", icon: <ReportProblemIcon />, navPath: "/app-dashboard/reports" },
  { id: 6, title: "Error Logs", icon: <ErrorOutlineIcon/>, navPath: "/app-dashboard/errors" },
  { id: 8, title: "Achievements", icon: <EmojiEventsIcon/>, navPath: "/app-dashboard/achievements" },
  { id: 7, title: "App Settings", icon: <SettingsApplicationsIcon/>, navPath: "/app-dashboard/settings" },
]

const navItems_2 = [
  { id: 9, title: "Tasks", icon: <AssignmentIcon/>, navPath: "/app-dashboard/tasks" },
]


const DrawerListMobile = () => {

  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <IconButton onClick={() => setIsOpen(prev => !prev)}>
        <Menu fontSize="large" sx={{ color: "black" }} />
      </IconButton>

        <Drawer anchor="left" open={isOpen} onClose={() => setIsOpen(false)}>

        <Box 
            width={{ xs: "80vw", md: 400, lg: 300 }} 
            height="100%"
            display="flex" 
            flexDirection="column" 
            bgcolor="#111" 
            p={3}
            gap={2}
            position="relative"
        >
          <Box 
            sx={{ p: 1, color: "white" }} 
            role="presentation"
          >
            <List>
              {navItems.map((x) => (
                <ListItem key={x.id} >
                  <ListItemButton onClick={() => router.push(x.navPath)}>
                    <ListItemIcon>
                      {x.icon}
                    </ListItemIcon>
                    <ListItemText primary={x.title} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
            <Divider sx={{ bgcolor: "white" }} />
            <List>
              {navItems_2.map((x) => (
                <ListItem key={x.id} >
                  <ListItemButton onClick={() => router.push(x.navPath)}>
                    <ListItemIcon>
                      {x.icon}
                    </ListItemIcon>
                    <ListItemText primary={x.title} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>
      </Drawer>
    </>
  )
}

const DrawerListDesktop = () => {
  const router = useRouter()
  return (
    <Box 
      sx={{ width: 300, p: 4, color: "black" }} 
      role="presentation"
    >
      <List>
        {navItems.map((x) => (
          <ListItem key={x.id} disablePadding>
            <ListItemButton onClick={() => router.push(x.navPath)}>
              <ListItemIcon>
                {x.icon}
              </ListItemIcon>
              <ListItemText primary={x.title} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {navItems_2.map((x) => (
          <ListItem key={x.id} >
            <ListItemButton onClick={() => router.push(x.navPath)}>
              <ListItemIcon>
                {x.icon}
              </ListItemIcon>
              <ListItemText primary={x.title} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  )
}

export default function AppDashboardNav() {
    return (
      <Box>  

        <Box display={{ xs: "block", lg: "none" }}>
          <DrawerListMobile />
        </Box>

        <Box display={{ xs: "none", lg: "block" }}>
          <DrawerListDesktop />
        </Box>
      </Box>
    );
  }