import { borderRadius } from "@/constants/constants"
import { Box, Typography } from "@mui/material"
import Link from "next/link"

type Color = "pink" | "blue" | "green" | "orange" | "purple" | "teal" | "yellow" | "red" | "cyan" | "lime"

type Props = {
    icon: React.ReactNode
    mainTitle: string
    subTitle: string
    href?: string
    color: Color
}

const handleProfileStatsItemColor = (color: Color) => {
    let bgColor = "";
    let textColor = "";

    switch (color) {
        case "pink":
            bgColor = "#FCE4EC";
            textColor = "#E91E63";
            break;
        case "blue":
            bgColor = "#E3F2FD";
            textColor = "#1E88E5";
            break;
        case "green":
            bgColor = "#E8F5E9";
            textColor = "#43A047";
            break;
        case "orange":
            bgColor = "#FFF3E0";
            textColor = "#FB8C00";
            break;
        case "purple":
            bgColor = "#F3E5F5";
            textColor = "#8E24AA";
            break;
        case "teal":
            bgColor = "#E0F2F1";
            textColor = "#00796B";
            break;
        case "yellow":
            bgColor = "#FFFDE7";
            textColor = "#FBC02D";
            break;
        case "red":
            bgColor = "#FFEBEE";
            textColor = "#D32F2F";
            break;
        case "cyan":
            bgColor = "#E0F7FA";
            textColor = "#00ACC1";
            break;
        case "lime":
            bgColor = "#F9FBE7";
            textColor = "#AFB42B";
            break;
        default:
            bgColor = "#F5F5F5";
            textColor = "#424242";
            break;
    }

    return { bgColor, textColor }
}

export const ProfileStatsItem = ({ icon, mainTitle, subTitle, href, color } : Props) => {

    const colors = handleProfileStatsItemColor(color)

    const content = (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            backgroundColor: "#fff",
            borderRadius: borderRadius,
            boxShadow: 3,
            px: 2,
            py: 1.5,
            width: "200px",
            transition: "all 0.2s ease",
            cursor: href ? "pointer" : "default",
            "&:hover": href
              ? {
                  transform: "translateY(-3px)",
                  boxShadow: "0px 4px 14px rgba(0,0,0,0.15)",
                }
              : {},
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 40,
              height: 40,
              borderRadius: "12px",
              backgroundColor: colors.bgColor,
              color: colors.textColor,
            }}
          >
            {icon}
          </Box>
    
          <Box>
            <Typography fontSize={18} fontWeight="bold">
              {mainTitle}
            </Typography>
            <Typography fontSize={14} variant="body2" color="text.secondary">
              {subTitle}
            </Typography>
          </Box>
        </Box>
      )
    
      return href ? <Link href={href}>{content}</Link> : content
}