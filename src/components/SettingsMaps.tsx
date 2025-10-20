"use client";

import { setMapID } from "@/app/actions"
import { MapIDType } from "@/interfaces/interfaces"
import { useUser } from "@clerk/nextjs"
import { Box, Typography } from "@mui/material"
import { useEffect, useState } from "react"


type MapArr = { id: MapIDType; imgUrl: string }[]
const maps: MapArr = [
    { id: "default", imgUrl: "/images/map_default.png" },
    { id: "lightmode", imgUrl: "/images/map_lightmode.png" },
    { id: "darkmode", imgUrl: "/images/map_darkmode.png" },
    { id: "minimalistic", imgUrl: "/images/map_minimalistic.png" },
    { id: "satelite", imgUrl: "/images/map_satelite.png" },
]
  

export const SettingsMaps= () => {

    const { user } = useUser()
    const [selected, setSelected] = useState<MapIDType>("default")
    const handleChange = async (newMapID: MapIDType) => {
      const result = await setMapID(newMapID)
      if(result.success) {
        setSelected(newMapID)
      }
    }

    useEffect(() => {
      if(!user) return
      setSelected((user.publicMetadata.mapID as MapIDType) || "default")

    }, [user])
  

    return (
      <Box>
        <Typography textAlign="center" sx={{ color: "black" }} fontWeight={600} mb={4} fontSize={18}>Select map style</Typography>
        <Box display="flex" alignItems="center" justifyContent="center" flexWrap="wrap" gap={2}>

          {maps.map((x) => (
            <Box
              key={x.id}
              width={{ xs: 120, sm: 200 }}
              height={{ xs: 120, sm: 200 }}
              onClick={() => handleChange(x.id)}
              sx={{
                position: "relative",
                borderRadius: 3,
                overflow: "hidden",
                cursor: "pointer",
                boxShadow:
                  selected === x.id
                    ? "0 0 0 3px #1976d2, 0 4px 10px rgba(0,0,0,0.3)"
                    : "0 2px 8px rgba(0,0,0,0.15)",
                transition: "all 0.25s ease",
                "&:hover": {
                  transform: "scale(1.03)",
                  boxShadow:
                    selected === x.id
                      ? "0 0 0 3px #1976d2, 0 6px 14px rgba(0,0,0,0.35)"
                      : "0 4px 12px rgba(0,0,0,0.25)",
                },
              }}
            >
              <img
                src={x.imgUrl}
                alt={x.id}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  filter: selected === x.id ? "brightness(1)" : "brightness(0.8)",
                  transition: "filter 0.2s ease",
                }}
              />
    
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  bgcolor: "rgba(0,0,0,0.5)",
                  color: "white",
                  textAlign: "center",
                  py: 0.5,
                  fontSize: { xs: "0.7rem", sm: "0.85rem" },
                }}
              >
                {x.id}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    );
  };
  