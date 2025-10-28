"use client";

import { Box, Modal, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { achievementIcons } from "@/lib/achievement-icons"
import { markAchievementAsSeen } from "@/app/actions"
import { AchievementID } from "@/interfaces/interfaces"

type Props = {
  profileID: string;
  achievementID: AchievementID;
  title: string
  desc: string
};

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: "95%", sm: 400 },
  px: { xs: 2, sm: 4 },
  py: 4,
  bgcolor: 'background.paper',
  borderRadius: 3,
  boxShadow: 24,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 2,
};

const MotionBox = motion(Box)

export const ModalAchievementAnimation = ({ profileID, achievementID, desc, title }: Props) => {
  const [open, setOpen] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(async () => {
      await markAchievementAsSeen(achievementID)
      setOpen(false)
      router.push(`/profile/${profileID}/achievements`)
    }, 5000);

    return () => clearTimeout(timer);
  }, [profileID, achievementID, router])

  return (
    <Modal open={open}>
      <Box sx={style}>
        <MotionBox
            display="flex"
            alignItems="center"
            justifyContent="center"
            animate={{ 
                scale: [1, 1.3, 1], 
                rotate: [0, 15, -15, 0],
                y: [0, -10, 0], 
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
            <Typography textAlign="center" fontSize={16}>✨</Typography>
            <Typography textAlign="center" fontSize={40}>{achievementIcons.find(x => x.code === achievementID)?.icon || ""}</Typography>
            <Typography textAlign="center" fontSize={16}>✨</Typography>
        </MotionBox>
        <Typography fontWeight={700} fontSize="1.2rem" color="black">{title}</Typography>
        <Typography color="gray">{desc}</Typography>
      </Box>
    </Modal>
  );
};
