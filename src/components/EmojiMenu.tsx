"use client";

import { useEffect, useState } from "react";
import { IconButton, Menu, Box, Tooltip, Skeleton } from "@mui/material";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import { useAuth } from "@clerk/nextjs";
import { IReactions } from "@/interfaces/interfaces";
import {
  REACTION_BIKES,
  REACTION_HEARTS,
  REACTION_MOUNTAINS,
  REACTION_TREES,
  REACTION_WATER,
  borderRadius,
} from "@/constants/constants";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ForestIcon from "@mui/icons-material/Forest";
import LandscapeIcon from "@mui/icons-material/Landscape";
import KayakingIcon from "@mui/icons-material/Kayaking";
import DirectionsBikeIcon from "@mui/icons-material/DirectionsBike";
import { CustomBadge } from "./CustomBadge"

type Props = {
  postID: string;
};

export const EmojiMenu = ({ postID }: Props) => {
  const { userId } = useAuth();
  const [reactions, setReactions] = useState<IReactions | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/reactions/${postID}`, { method: "GET" });
        if (!res.ok) {
        } // TODO
        const data = await res.json();
        setReactions(data.reactions);
      } catch (err: unknown) {
        console.log(err);
      }
    };
    fetchData();
  }, []);

  const handleReaction = async (reactionType: string, wantRemove: boolean) => {
    try {
      const res = await fetch("/api/reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postID, reactionType, wantRemove }),
      });
      if (!res.ok) {
      } // TODO
      const data = await res.json();
      setReactions(data.reactions);
    } catch (err: unknown) {
      console.log(err);
    }
  };


  if (!reactions) return <Skeleton variant="circular" width={20} height={20} />;

  const { hearts, trees, mountains, water, bikes } = reactions
  const totalReactions = hearts.length + trees.length + mountains.length + water.length + bikes.length

  if (userId)
    return (
      <>
        <Tooltip title="React">
            <CustomBadge count={totalReactions} variant="standard">
                <IconButton onClick={handleClick}>
                    <EmojiEmotionsIcon color="action" />
                </IconButton>
            </CustomBadge>
        </Tooltip>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          transformOrigin={{ vertical: "bottom", horizontal: "center" }}
          sx={{ borderRadius: borderRadius, p: 1 }}
        >
          <Box display="flex" gap={1} p={1}>
            <IconButton
              onClick={() =>
                handleReaction(
                  REACTION_HEARTS,
                  reactions.hearts.includes(userId)
                )
              }
            >
              <CustomBadge
                variant="standard"
                count={reactions.hearts.length}
              >
                <FavoriteIcon
                  sx={{ fontSize: 16 }}
                  className={
                    reactions.hearts.includes(userId)
                      ? "text-red-500"
                      : "text-black"
                  }
                />
              </CustomBadge>
            </IconButton>

            <IconButton
              onClick={() =>
                handleReaction(REACTION_TREES, reactions.trees.includes(userId))
              }
            >
              <CustomBadge
                count={reactions.trees.length}
                variant="standard"
              >
                <ForestIcon
                  sx={{ fontSize: 16 }}
                  className={
                    reactions.trees.includes(userId)
                      ? "text-green-800"
                      : "text-black"
                  }
                />
              </CustomBadge>
            </IconButton>

            <IconButton
              onClick={() =>
                handleReaction(
                  REACTION_MOUNTAINS,
                  reactions.mountains.includes(userId)
                )
              }
            >
              <CustomBadge
                variant="standard"
                count={reactions.mountains.length}
              >
                <LandscapeIcon
                  sx={{ fontSize: 16 }}
                  className={
                    reactions.mountains.includes(userId)
                      ? "text-gray-300"
                      : "text-black"
                  }
                />
              </CustomBadge>
            </IconButton>

            <IconButton
              onClick={() =>
                handleReaction(REACTION_WATER, reactions.water.includes(userId))
              }
            >
              <CustomBadge
                variant="standard"
                count={reactions.water.length}
              >
                <KayakingIcon
                  sx={{ fontSize: 16 }}
                  className={
                    reactions.water.includes(userId)
                      ? "text-blue-400"
                      : "text-black"
                  }
                />
              </CustomBadge>
            </IconButton>

            <IconButton
              onClick={() =>
                handleReaction(REACTION_BIKES, reactions.bikes.includes(userId))
              }
            >
              <CustomBadge
                variant="standard"
                count={reactions.bikes.length}
              >
                <DirectionsBikeIcon
                  sx={{ fontSize: 16 }}
                  className={
                    reactions.bikes.includes(userId)
                      ? "text-orange-400"
                      : "text-black"
                  }
                />
              </CustomBadge>
            </IconButton>
          </Box>
        </Menu>
      </>
    );
};
