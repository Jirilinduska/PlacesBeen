"use client";

import { useKeyboard } from "@/hooks/useKeyboard"
import { Box, Modal } from "@mui/material"
import { useState } from "react"
import { useSwipeable } from "react-swipeable";

export const PostImages = ({ images, height }:{ images: string[], height: string }) => {

    const [open, setOpen] = useState(false)
    const [imgIndex, setImgIndex] = useState<number>(0)

    useKeyboard(open, images.length, setImgIndex)

    const handlers = useSwipeable({
      onSwipedLeft: () => setImgIndex((prev) => (prev + 1) % images.length),
      onSwipedRight: () => setImgIndex((prev) => (prev - 1 + images.length) % images.length),
      trackMouse: true, // desktop mouse 
    })

  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent={images.length === 1 ? "center" : "space-between"}
      gap={images.length === 1 ? 0 : 1}
      my={4}
    >
      <Box 
        width={images.length === 1 ? "100%" : "50%"}
        height={height} 
        sx={{ cursor: "pointer" }} 
        onClick={() => {
            setOpen(true)
            setImgIndex(0)
        }}
      >
        <img
          className="w-full h-full object-cover"
          src={images[0]}
          alt={images[0]}
        />
      </Box>
      {images.length > 1 && 
        <Box 
            width="50%" 
            height={height}
            sx={{ cursor: "pointer" }}
            onClick={() => {
                setOpen(true)
                setImgIndex(1)
            }}
        >
            <img
                className="w-full h-full object-cover"
                src={images[1]}
                alt={images[1]}
            />
        </Box>}

        <Modal open={open} onClose={() => setOpen(false)}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "80%",
              height: "90%",
              maxWidth: "100vw",
              maxHeight: "100vh",
              bgcolor: "black",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box {...handlers} sx={{ position: "relative", width: "100%", height: "100%" }}>
              <img
                className="w-full h-full object-contain"
                src={images[imgIndex]}
                alt={images[imgIndex]}
              />

              {images.length > 1 && (
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 20,
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    gap: 2,
                  }}
                >
                  <Box
                    onClick={() => setImgIndex(0)}
                    bgcolor={imgIndex === 0 ? "white" : "gray"}
                    sx={{ cursor: "pointer" }}
                    width="15px"
                    height="15px"
                    borderRadius="50%"
                  />
                  <Box
                    onClick={() => setImgIndex(1)}
                    bgcolor={imgIndex === 1 ? "white" : "gray"}
                    sx={{ cursor: "pointer" }}
                    width="15px"
                    height="15px"
                    borderRadius="50%"
                  />
                </Box>
              )}
            </Box>
          </Box>
        </Modal>
        
    </Box>

    
  );
};
