"use client"

import { borderRadius } from "@/constants/constants"
import { Box, Button, IconButton, Skeleton, Tooltip, Typography } from "@mui/material"
import { PostLocation } from "./PostLocation"
import LanguageIcon from '@mui/icons-material/Language';
import { useState } from "react"
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

type Props = {
    loading: boolean
    placeID: string,
    name: string,
    country_code: string,
    lat: number,
    lon: number,
    city: string,
    website: string
    imageUrl: string | null
    historicType: string
    wantsVisit: boolean
}


const handleHistoricType = (historicType: string) => {
    let value = ""
    switch (historicType) {
        case "castle":
            value = "🏰 Castle"
            break;
        case "mine":
            value = "⛏️ Mine"
            break;
        case "ruins":
            value = "🪨 Ruins"
            break;
        case "monastery":
            value = "🕍 Monastery"
            break;
        case "church":
            value = "⛪ Church"
            break;
        case "monument":
            value = "🗿 Monument"
            break;
        case "cathedral":
            value = "🕍 Cathedral"
            break;
        case "tomb":
            value = "🪦 Tomb"
            break;
        case "manor":
            value = "🏰 Manor"
            break;
        case "industrial":
            value = "🏭 Industrial"
            break;
        case "heritage":
            value = "🏛️ Heritage"
            break;        
        default:
            value = ""
            break;
    }
    return value
}

export const BrowsePlaceItem = ({ placeID, name, country_code, lat, lon, city, website, historicType, loading, imageUrl, wantsVisit } : Props) => {

    const [wantsVisitItem, setWantsVisitItem] = useState(wantsVisit)
    const [itemLoading, setItemLoading] = useState(false)

    const createWantVisitPost = async() => {
        const payload = {
            placeTitle: name,
            placeName: city,
            lat,
            lon,
            note: "",
            images: [],
            beenThere: false,
            stars: 0,
            country_code,
            county: "",
            municipality: "",
            isPublic: true,
            placeID
        }
        setItemLoading(true)
        try {
            const res = await fetch("/api/posts", {
                method: "Post",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            })

            if(!res.ok) {
                // TODO error!
            }

            setWantsVisitItem(true)
        } catch (error) {
            console.error(error)
        } finally {
            setItemLoading(false)
        }
    }


  return (
    <Box 
        boxShadow={3} 
        borderRadius={borderRadius} 
        color="black" 
        mb={2} 
        display="flex"
        gap={1}
        height="200px"
    >

        <Box 
            width={{ xs: "40%", sm: "25%" }} 
            height="100%" 
            overflow="hidden"
            sx={{ 
                borderTopLeftRadius: borderRadius,
                borderBottomLeftRadius: borderRadius
            }}
        >
            {loading 
                ? <Skeleton sx={{ bgcolor: 'grey.900' }} variant="rectangular" width="100%" height="100%" />
                : (
                    <img
                        src={imageUrl ? imageUrl : "/images/default_avatar.png"}
                        alt={name}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: imageUrl ? "cover" : "contain",
                            display: "block",
                        }}
                    />  
                )
            }
        </Box>

        <Box p={{ xs: 1, sm: 2 }} width={{ xs: "60%", sm: "75%" }} display="flex" flexDirection="column" justifyContent="space-between">
            <Box>
                <Box display="flex" alignItems={{ xs: "start", sm: "center" }} justifyContent="space-between" flexDirection={{ xs: "column", sm: "row" }}>
                    {loading
                        ? <Skeleton variant="text" sx={{ width: { xs: "100%", sm: 200 } }} />
                        : <Typography fontWeight={600} fontSize={{ xs: 14, sm: 16 }}>{name}</Typography>
                    }
                    {loading
                        ? <Skeleton variant="text" width={90} />
                        :  <PostLocation 
                                countryCode={country_code} 
                                county="" 
                                lat={lat} 
                                lon={lon} 
                                municipality="" 
                                placeName={city}
                            />
                    }
                </Box>
                {loading
                    ? <Skeleton variant="text" width={100} sx={{ my: 2 }} />
                    : <Typography my={2} fontSize={14}>{handleHistoricType(historicType)}</Typography>
                }
            </Box>  
            <Box>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                    {website 
                        ? (
                            <Tooltip title="Website">
                                <IconButton
                                    href={website}
                                    target="_blank"
                                >
                                    <LanguageIcon />
                                </IconButton>
                            </Tooltip>  
                        ) : <Box></Box>
                    }
                    {wantsVisitItem
                        ? (
                            <Tooltip title="I want visit">
                                <CheckCircleIcon color="success"/>
                            </Tooltip>
                        )
                        : (
                            <Button
                                loading={loading || itemLoading}
                                variant="contained"
                                size="small"
                                onClick={createWantVisitPost}
                            >
                                I want visit
                            </Button>  
                        )
                    
                    }

                </Box>
            </Box>
        </Box>
</Box>
  );
};