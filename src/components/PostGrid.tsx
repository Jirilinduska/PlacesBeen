"use client";

import { borderRadius } from "@/constants/constants"
import { Box, Divider, IconButton, Modal, Tooltip, Typography } from "@mui/material"
import { useState } from "react"
import { UserBadge } from "./UserBadge"
import { PostLocation } from "./PostLocation"
import { Emoji } from "./Emoji"
// import { Stars } from "./Stars"
import { TripDate } from "./TripDate"
import BurstModeIcon from '@mui/icons-material/BurstMode';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { EllipsisText } from "./EllipsisText"

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: "95%", sm: "85%", md: "75%" },
    height: { xs: "auto", md: "75%" },
    maxHeight: { xs: "90vh", md: "75%" },
    color: "black",
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    borderRadius: 2,
    overflowY: { xs: "auto", md: "hidden" }, 
    p: { xs: 1, md: 0 },
  }


type Props = {
  images: string[]
  postID: string
  placeTitle: string
  userID: string
  countryCode: string
  county: string
  lat: number
  lon: number
  municipality: string
  placeName: string
//   stars: number
  note: string
  tripdate: Date
}

export const PostGrid = ({ images, postID, placeTitle, userID, countryCode, county, lat, lon, municipality, placeName, note, tripdate }: Props) => {


    const [open, setOpen] = useState(false)

    const [gridImg, setGridImg] = useState({
        image: images[0],
        index: 0
    })

    const [modalImg, setModalImg] = useState({
        image: images[0],
        index: 0
    })

    const toggleModalImage = (dir: "prev" | "next") => {
        if(images.length === 1) return
        if(dir === "next") {
            setModalImg({ image: images[1], index: 1 })
        }
        if(dir === "prev") {
            setModalImg({ image: images[0], index: 0 })
        }
    }
  
    return (
      <>
            <Box
                position="relative"
                borderRadius={borderRadius}
                overflow="hidden"
                boxShadow={3}
                onClick={() => setOpen(true)}
                sx={{
                    aspectRatio: "1 / 1",
                    cursor: "pointer"
                }}
            >
                <img
                    src={gridImg.image}
                    alt={gridImg.image}
                    style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover"
                    }}
                />

                { images.length === 2 && 
                    <Tooltip title="More images">
                        <BurstModeIcon 
                            fontSize="large"
                            sx={{ 
                                position: "absolute", 
                                bottom: 10, 
                                left: 10, 
                                color: "black",
                            }} 
                        /> 
                    </Tooltip>
                }
            </Box>
  
            <Modal
                open={open}
                onClose={(e, reason) => {
                    if (reason === "backdropClick") {
                    setOpen(false)
                    }
                }}
            >
                <Box sx={style} onClick={(e) => e.stopPropagation()}>
                    <Box 
                        display="flex" 
                        flexDirection={{ xs: "column", md: "row" }}
                        justifyContent="space-between" 
                        height="100%"
                    >

                        <Box 
                            width={{ xs: "100%", md: "70%" }} 
                            height={{ xs: 300, sm: 350, md: "100%" }} 
                            position="relative"
                        >
                            {modalImg.index === 1 &&
                                <IconButton
                                    sx={{
                                        position: "absolute",
                                        top: "50%",
                                        left: 10,
                                        transform: "translateY(-50%)",
                                        zIndex: 10,
                                        bgcolor: "rgba(255,255,255,0.7)"
                                    }}
                                    onClick={() => toggleModalImage("prev")}
                                >
                                    <ArrowBackIosIcon />
                                </IconButton>
                            }
                            <img
                                src={modalImg.image}
                                alt={modalImg.image}
                                style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover"
                                }}
                            />
                            {(modalImg.index === 0) && (images.length > 1) && 
                                <IconButton
                                    sx={{
                                        position: "absolute",
                                        top: "50%",
                                        right: 10,
                                        transform: "translateY(-50%)",
                                        zIndex: 10,
                                        bgcolor: "rgba(255,255,255,0.7)"
                                    }}
                                    onClick={() => toggleModalImage("next")}
                                >
                                    <ArrowForwardIosIcon />
                                </IconButton>
                            }
                        </Box>

                        <Box 
                            width={{ xs: "100%", md: "30%" }} 
                            height={{ xs: "40%", md: "100%" }} 
                            p={2} 
                            display="flex" 
                            flexDirection="column" 
                            justifyContent="space-between"
                        >
                            <Box>
                                <Box px={2} mb={1} width="100%">
                                    <EllipsisText 
                                        textValue={placeTitle}
                                        fontSize={14}
                                        fontBold
                                        maxWidth={{ xs: "100%" }}
                                    />
                                </Box>
                                <PostLocation 
                                    countryCode={countryCode}
                                    county={county}
                                    lat={lat}
                                    lon={lon}
                                    municipality={municipality}
                                    placeName={placeName}
                                />
                                <Divider sx={{ my: 1 }} />
                                <UserBadge userID={userID} /> 
                                <Divider sx={{ my: 1 }} />
                                <TripDate tripDate={tripdate}/>
                                <Divider sx={{ my: 1 }} />
                                <Typography>{note}</Typography>
                            </Box>
                            <Box>
                                {/* {stars > 0 && <Stars stars={stars} createdByUserID={userID} />} */}
                                <Divider sx={{ my: 1 }} />  
                                <Emoji postID={postID} />
                            </Box>
                        </Box>
                        
                    </Box>

                </Box>

            </Modal>
      </>
    );
  };
  
