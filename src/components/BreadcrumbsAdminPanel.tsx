"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Breadcrumbs, Link, Typography, Box } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import FolderIcon from "@mui/icons-material/Folder";
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import SettingsApplicationsIcon from '@mui/icons-material/SettingsApplications';
import AssignmentIcon from '@mui/icons-material/Assignment';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import CircleNotificationsIcon from '@mui/icons-material/CircleNotifications';

const labelsMap: Record<string, { label: string; icon: React.ReactNode }> = {
  "app-dashboard": { label: "App Dashboard", icon: <DashboardIcon fontSize="small" /> },
  users: { label: "Users", icon: <PeopleAltIcon fontSize="small" /> },
  posts: { label: "Posts", icon: <DynamicFeedIcon fontSize="small" /> },
  activity: { label: "Activity", icon: <AccessTimeIcon fontSize="small" /> },
  reports: { label: "Reports", icon: <ReportProblemIcon fontSize="small" /> },
  achievements: { label: "Achievements", icon: <EmojiEventsIcon fontSize="small" /> },
  errors: { label: "Errors", icon: <ErrorOutlineIcon fontSize="small" /> },
  settings: { label: "Settings", icon: <SettingsApplicationsIcon fontSize="small" /> },
  tasks: { label: "Tasks", icon: <AssignmentIcon fontSize="small" /> },
  notifications: { label: "Notifications", icon: <CircleNotificationsIcon fontSize="small" /> },
};

export default function BreadcrumbsAdminPanel() {
  const pathname = usePathname();
  const router = useRouter();

  const pathSegments = pathname?.split("/").filter(Boolean) ?? ["placeholder"];

  const breadcrumbs: React.ReactNode[] = pathSegments.map((segment, index) => {
    const href = "/" + pathSegments.slice(0, index + 1).join("/");
    const isLast = index === pathSegments.length - 1;

    const labelData = labelsMap[segment];
    const label = labelData
      ? labelData.label
      : decodeURIComponent(segment).replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const icon = labelData ? labelData.icon : <FolderIcon fontSize="small" />;

    const content = (
      <Box display="flex" alignItems="center" gap={0.5}>
        {icon}
        <Typography variant="body2" fontWeight={isLast ? 600 : 400} component="span">
          {label}
        </Typography>
      </Box>
    );

    return isLast ? (
      <Box key={href} display="inline-flex" alignItems="center" color="text.primary">
        {content}
      </Box>
    ) : (
      <Link
        key={href}
        underline="hover"
        color="inherit"
        sx={{ cursor: "pointer", display: "inline-flex", alignItems: "center" }}
        onClick={() => router.push(href)}
      >
        {content}
      </Link>
    );
  });

  return <Breadcrumbs component="div" sx={{ mb: 2 }}>{breadcrumbs}</Breadcrumbs>;
}
