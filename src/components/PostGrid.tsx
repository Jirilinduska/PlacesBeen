"use client";

import { borderRadius } from "@/constants/constants"
import { Box } from "@mui/material"

type Props = {
  images: string[]
}

export const PostGrid = ({ images }: Props) => {
  return (
    <Box
      position="relative"
      width="100%"
      borderRadius={borderRadius}
      overflow="hidden"
      boxShadow={3}
      sx={{
        aspectRatio: "1 / 1",
        cursor: "pointer"
      }}
    >
      <img
        src={images[0]}
        alt=""
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </Box>
  )
}
