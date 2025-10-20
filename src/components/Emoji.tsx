"use client";

import { Badge, Box, IconButton, Skeleton } from "@mui/material"
import FavoriteIcon from '@mui/icons-material/Favorite';
import ForestIcon from '@mui/icons-material/Forest';
import LandscapeIcon from '@mui/icons-material/Landscape';
import KayakingIcon from '@mui/icons-material/Kayaking';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import { useAuth } from "@clerk/nextjs"
import { useEffect, useState } from "react"
import { IReactions } from "@/interfaces/interfaces"
import { REACTION_BIKES, REACTION_HEARTS, REACTION_MOUNTAINS, REACTION_TREES, REACTION_WATER } from "@/constants/constants"

type Props = {
    postID: string
}

export const Emoji = ({ postID } : Props) => {

    const { userId } = useAuth()
    const [reactions, setReactions] = useState<IReactions | null>(null)

    useEffect(() => {
        const fetchData = async() => {
            try {
                const res = await fetch(`/api/reactions/${postID}`, { method: "GET" })
                if(!res.ok) {} // TODO
                const data = await res.json()
                setReactions(data.reactions)
            } catch (err: unknown) {
                console.log(err)
            }
        }
        fetchData()
    }, [])


    const handleReaction = async(reactionType: string, wantRemove: boolean) => {
        try {
            const res = await fetch("/api/reactions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ postID, reactionType, wantRemove })
            })
            if(!res.ok) {}// TODO 
            const data = await res.json()
            setReactions(data.reactions)
        } catch (err: unknown) {
            console.log(err)
        }
    }

    if(!reactions) {
        return (
            <Box display="flex" gap={1} my={2}>
                <Skeleton variant="circular" width={20} height={20} />
                <Skeleton variant="circular" width={20} height={20} />
                <Skeleton variant="circular" width={20} height={20} />
                <Skeleton variant="circular" width={20} height={20} />
                <Skeleton variant="circular" width={20} height={20} />
            </Box>
        )
    }


    if(userId) {
        return (
            <Box my={1} display="flex" alignItems="center" gap={1}>
        

                <IconButton onClick={() => handleReaction(REACTION_HEARTS, reactions.hearts.includes(userId))}>
                    <Badge
                        color="primary"
                        badgeContent={reactions.hearts.length}
                        max={99}
                        sx={{
                            "& .MuiBadge-badge": {
                            fontSize: "0.5rem",
                            height: 14,
                            minWidth: 14,
                            padding: "0 2px",
                            },
                        }}
                    >
                        <FavoriteIcon sx={{ fontSize: 16 }} className={reactions.hearts.includes(userId) ? "text-red-500" : "text-black"} />
                    </Badge>
                </IconButton>
        
                <IconButton onClick={() => handleReaction(REACTION_TREES, reactions.trees.includes(userId))}>
                    <Badge
                        color="primary"
                        badgeContent={reactions.trees.length}
                        max={99}
                        sx={{
                            "& .MuiBadge-badge": {
                            fontSize: "0.5rem",
                            height: 14,
                            minWidth: 14,
                            padding: "0 2px",
                            },
                        }}
                    >
                        <ForestIcon sx={{ fontSize: 16 }} className={reactions.trees.includes(userId) ? "text-green-800" : "text-black"} />
                    </Badge>
                </IconButton>
        
                <IconButton onClick={() => handleReaction(REACTION_MOUNTAINS, reactions.mountains.includes(userId))}>
                    <Badge
                        color="primary"
                        badgeContent={reactions.mountains.length}
                        max={99}
                        sx={{
                            "& .MuiBadge-badge": {
                            fontSize: "0.5rem",
                            height: 14,
                            minWidth: 14,
                            padding: "0 2px",
                            },
                        }}
                    >
                        <LandscapeIcon sx={{ fontSize: 16 }}  className={reactions.mountains.includes(userId) ? "text-gray-300" : "text-black"} />
                    </Badge>
                </IconButton>

                <IconButton onClick={() => handleReaction(REACTION_WATER, reactions.water.includes(userId))}>
                    <Badge
                        color="primary"
                        badgeContent={reactions.water.length}
                        max={99}
                        sx={{
                            "& .MuiBadge-badge": {
                            fontSize: "0.5rem",
                            height: 14,
                            minWidth: 14,
                            padding: "0 2px",
                            },
                        }}
                    >
                        <KayakingIcon sx={{ fontSize: 16 }}  className={reactions.water.includes(userId) ? "text-blue-400" : "text-black"} />
                    </Badge>
                </IconButton>

                <IconButton onClick={() => handleReaction(REACTION_BIKES, reactions.bikes.includes(userId))}>
                    <Badge
                        color="primary"
                        badgeContent={reactions.bikes.length}
                        max={99}
                        sx={{
                            "& .MuiBadge-badge": {
                            fontSize: "0.5rem",
                            height: 14,
                            minWidth: 14,
                            padding: "0 2px",
                            },
                        }}
                    >
                        <DirectionsBikeIcon sx={{ fontSize: 16 }}  className={reactions.bikes.includes(userId) ? "text-orange-400" : "text-black"} />
                    </Badge>
                </IconButton>
        
            </Box>
        )
    }
};