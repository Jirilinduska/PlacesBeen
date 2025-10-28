"use client"

import { borderRadius } from "@/constants/constants"
import { Box, Skeleton, Typography, keyframes } from "@mui/material"
import Link from "next/link"
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import { ButtonCopy } from "./ButtonCopy"

type Color = 
  "pink" | "blue" | "green" | "orange" | "purple" | "teal" | "yellow" | "red" | "cyan" | "lime" | "mongoDB" | "cloudinary"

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
        case "mongoDB":
            bgColor = "#E8F5E9";
            textColor = "#47A248"; 
            break;
        case "cloudinary":
            bgColor = "#BBDEFB"; 
            textColor = "#1976D2";
              break;
        default:
            bgColor = "#F5F5F5";
            textColor = "#424242";
            break;
    }

    return { bgColor, textColor }
}

type Props = {
    icon?: React.ReactNode
    mainTitle?: string
    subTitle?: string
    href?: string
    color: Color
    loading?: boolean
    itemWidth?: string | number
    copyIcon?: boolean
    copyValue?: string
    fontSizeSubtitle?: number
    copyValueMsg?: string
    imgUrl?: string
    highlighted?: boolean
    fontSizeMaintitle?: number  
}

const spin = keyframes({
  "0%": { transform: "rotate(0deg)" },
  "100%": { transform: "rotate(360deg)" },
})

export const StatsItem = ({ icon, mainTitle, subTitle, href, color, loading, itemWidth = "230px", copyIcon, copyValue, copyValueMsg, fontSizeSubtitle = 14, imgUrl, highlighted, fontSizeMaintitle = 18 } : Props) => {

    const colors = handleProfileStatsItemColor(color)

    const handleIcon = () => {
      if(loading) return <HourglassEmptyIcon />
      if(!loading && icon) return icon 
      if(!loading && imgUrl) return <img className="w-full h-full" src={imgUrl} alt={imgUrl} />
      return null   
    }

    const content = (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: copyIcon ? "space-between" : "",
            gap: 2,
            backgroundColor: "#fff",
            borderRadius: borderRadius,
            boxShadow: highlighted ? "0 0 10px 2px rgba(255, 0, 0, 0.6)" : 3,
            px: 2,
            py: 1.5,
            width: itemWidth,
            transition: "all 0.2s ease",
            cursor: href ? "pointer" : "default",
            "&:hover": href
              ? {
                  transform: "translateY(-3px)",
                  boxShadow: highlighted
                    ? "0 0 18px 3px rgba(255, 0, 0, 0.75)"
                    : "0px 4px 14px rgba(0,0,0,0.15)",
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
              animation: loading ? `${spin} 2s linear infinite` : "none"
            }}
          >
            {handleIcon()}
          </Box>
    
          <Box>
            {loading
              ? <Skeleton variant="text" width={50} sx={{ fontSize: fontSizeMaintitle }} />
              : <Typography fontSize={fontSizeMaintitle} fontWeight="bold">{mainTitle}</Typography>
            }

            {loading
              ? <Skeleton variant="text" width={100} sx={{ fontSize: fontSizeSubtitle }} />
              : <Typography fontSize={fontSizeSubtitle} variant="body2" color="text.secondary">{subTitle}</Typography>
            }
            
          </Box>

          {copyIcon && copyValue && <ButtonCopy copyValue={copyValue} copyValueMsg={copyValueMsg} />}
        </Box>
      )
    
      return href ? <Link href={href}>{content}</Link> : content
}