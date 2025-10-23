"use client"

import { Box, Button, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material"
import DashboardIcon from '@mui/icons-material/Dashboard';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupIcon from '@mui/icons-material/Group';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import AssignmentIcon from '@mui/icons-material/Assignment';
import React, { useState } from "react"
import Link from "next/link"
import NavigationIcon from '@mui/icons-material/Navigation';
import CircleNotificationsIcon from '@mui/icons-material/CircleNotifications';

const navItems = [
  { id: 1, title: "App Dashboard", icon: <DashboardIcon/>, navPath: "/app-dashboard" },
  { id: 2, title: "Users", icon: <GroupIcon/>, navPath: "/app-dashboard/users" },
  { id: 3, title: "Posts", icon: <DynamicFeedIcon/>, navPath: "/app-dashboard/posts" },
  { id: 4, title: "Activity", icon: <AccessTimeIcon/>, navPath: "/app-dashboard/activity" },
  { id: 5, title: "Reports", icon: <ReportProblemIcon />, navPath: "/app-dashboard/reports" },
  { id: 6, title: "Error Logs", icon: <ErrorOutlineIcon/>, navPath: "/app-dashboard/errors" },
  { id: 7, title: "Notifications", icon: <CircleNotificationsIcon/>, navPath: "/app-dashboard/notifications" },
  { id: 8, title: "Achievements", icon: <EmojiEventsIcon/>, navPath: "/app-dashboard/achievements" },
  { id: 9, title: "App Settings", icon: <SettingsApplicationsIcon/>, navPath: "/app-dashboard/settings" },
  { id: 10, title: "Admin Tasks", icon: <AssignmentIcon/>, navPath: "/app-dashboard/tasks" },
]

const DrawerListMobile = () => {

  const [isOpen, setIsOpen] = useState(false)
  const onClose = () => setIsOpen(false)


  return (
    <>
        <Box display="flex" justifyContent="center">
            <Button
              variant="contained"
              color="info"
              startIcon={<NavigationIcon />}
              onClick={() => setIsOpen(true)}
            >
              Admin navigation
            </Button>
        </Box>

        <Drawer anchor="left" open={isOpen} onClose={() => setIsOpen(false)}>

        <Box 
            width={{ xs: "70vw", md: 400, lg: 300 }} 
            height="100vh"
            display="flex" 
            flexDirection="column" 
            bgcolor="#111" 
            position="relative"
        >
          <Box 
            sx={{ color: "white" }} 
            role="presentation"
          >
            <List>
              {navItems.map((x) => (
                <ListItem key={x.id} >
                  <ListItemButton 
                    LinkComponent={Link}
                    href={x.navPath}
                    onClick={onClose}
                  >
                    <ListItemIcon>
                      {React.cloneElement(x.icon, { sx: { color: "white" } })}
                    </ListItemIcon>
                    <ListItemText primary={x.title} primaryTypographyProps={{ fontSize: "0.9rem" }}  />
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
  return (
    <Box 
      sx={{ width: 300, p: 4, color: "black" }} 
      role="presentation"
    >
      <List>
        {navItems.map((x) => (
          <ListItem key={x.id} disablePadding>
            <ListItemButton
              LinkComponent={Link}
              href={x.navPath}
            >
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