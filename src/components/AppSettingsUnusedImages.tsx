"use client";

import { Accordion, AccordionDetails, AccordionSummary, Box, Button, IconButton, Typography } from "@mui/material"
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { borderRadius } from "@/constants/constants"
import HideImageIcon from '@mui/icons-material/HideImage';
import { useState } from "react"
import { deleteImageFromCloudinary, deleteUnusedImages, scanUnusedImages } from "@/app/actions"
import { useSnackbar } from "notistack"
import CancelIcon from '@mui/icons-material/Cancel';
import { TimeAgo } from "./TimeAgo"

type Props = {
    lastScan: Date
}

export const AppSettingsUnusedImages = ({ lastScan } : Props) => {

    const { enqueueSnackbar } = useSnackbar()

    const [lastScanDate, setLastScanDate] = useState(lastScan)
    const [loading, setLoading] = useState(false)
    const [finished, setFinished] = useState(false)
    const [unusedImages, setUnusedImages] = useState<string[]>([])

    const handleScan = async() => {
        setLoading(true)
        const result = await scanUnusedImages()
        if(result.success) {
            setUnusedImages(result.images)
            setLastScanDate(new Date())
            setFinished(true)
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

    const handleDeleteImage = async(imgUrl: string) => {
        setLoading(true)
        const result = await deleteImageFromCloudinary(imgUrl)
        if(result.success) {
            const newArr = unusedImages.filter(x => x !== imgUrl)
            setUnusedImages(newArr)
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

    const handleDeleteAll = async() => {
        setLoading(true)
        const result = await deleteUnusedImages(unusedImages)
        if(result.success) {
            setUnusedImages([])
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

  return (
    <Accordion sx={{ boxShadow: 3, borderRadius: borderRadius }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography display="flex" alignItems="center" gap={1} fontWeight={600} fontSize={{ xs: 10, md: 16 }}>
                <HideImageIcon />
                Unused Images
            </Typography>
        </AccordionSummary>
    
        <AccordionDetails>

            <Box display="flex" alignItems="center" gap={0.5} mb={4}>
                <Typography fontSize={12}>Last scan</Typography>
                <TimeAgo date={lastScanDate} />
            </Box>

            <Box display="flex" alignItems="center" gap={2} flexWrap="wrap" mb={4}>
                <Button
                    variant="contained"
                    color="success"
                    size="small"
                    loading={loading}
                    onClick={handleScan}
                    disabled={finished}
                >
                    Start scan
                </Button>

                {finished && unusedImages.length > 0 && 
                    <Button
                        variant="contained"
                        onClick={handleDeleteAll}
                        color="error"
                        size="small"
                        loading={loading}
                    >
                        Delete all
                    </Button>
                }
            </Box>

            {finished &&
                <Typography fontWeight={600} mb={4}>
                    {unusedImages.length} unused images
                </Typography>
            }

            <Box display="flex" alignItems="center" gap={2} flexWrap="wrap">
                {unusedImages.map(x => (
                    <Box
                        width={100}
                        height={100}
                        position="relative"
                        key={x}
                        border="1px solid black"
                    >
                        <Box width="100%" height="100%" overflow="hidden">
                            <img
                                src={x}
                                alt={x}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />
                        </Box>


                        <IconButton
                            onClick={() => handleDeleteImage(x)}
                            loading={loading}
                            sx={{
                                position: "absolute",
                                top: -20,
                                right: -20,
                                zIndex: 10,
                            }}
                        >
                            <CancelIcon color="error" />
                        </IconButton>

                    </Box>
                ))}
            </Box>

        </AccordionDetails>
    </Accordion>
  );
};