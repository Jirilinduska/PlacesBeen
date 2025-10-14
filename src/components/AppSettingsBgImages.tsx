"use client";

import { removeAdminProfileBgImage, uploadAdminProfileBgImage } from "@/app/actions"
import { useAuth } from "@clerk/nextjs"
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, IconButton, Typography } from "@mui/material"
import { useSnackbar } from "notistack"
import { useState } from "react"
import CancelIcon from '@mui/icons-material/Cancel';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { borderRadius } from "@/constants/constants"
import ImageIcon from '@mui/icons-material/Image';

type Props = {
    images: string[]
}

export const AppSettingsBgImages = ({ images } : Props) => {

    const { enqueueSnackbar } = useSnackbar()
    const { userId } = useAuth()
    const [data, setData] = useState<string[]>(images)

    const [state, setState] = useState({
        wantEditImages: false,
        loading: false
    })

    const handleUpload = async(e: React.ChangeEvent<HTMLInputElement>) => {
        if(!userId) return  
        if (!e.target.files || e.target.files.length === 0) return
        setState((prev) => ({...prev, loading: true}))
        const file = e.target.files[0]
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onloadend = async () => {
        const base64data = reader.result as string
        try {
            const result= await uploadAdminProfileBgImage(base64data)
            if(result.success) {
                setData(prev => [...prev, result.imgUrl])
                enqueueSnackbar("Image uploaded", { variant: "success" })
            } else {
                enqueueSnackbar(result.errMsg, { variant: "error" })
            }
        } catch (err) {
            console.error(err)
        } finally {
            setState((prev) => ({...prev, loading: false}))
        }
    }}

    const handleDelete = async(imgUrl: string) => {
        setState((prev) => ({...prev, loading: true}))
        const result = await removeAdminProfileBgImage(imgUrl)
        if(result.success) {
            const newArr = data.filter(x => x !== imgUrl)
            setData(newArr)
            enqueueSnackbar("Image removed", { variant: "success" })
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setState((prev) => ({...prev, loading: false}))
    }

    return (
        <Accordion sx={{ boxShadow: 3, borderRadius: borderRadius }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography display="flex" alignItems="center" gap={1} fontWeight={600} fontSize={{ xs: 10, md: 16 }}>
                    <ImageIcon />
                    Profile background images
                </Typography>
            </AccordionSummary>
            
            <AccordionDetails>

                <Box display="flex" alignItems="center" gap={2} justifyContent="flex-end">
                    <Button
                        variant="contained"
                        color={state.wantEditImages ? "success" : "info"}
                        size="small"
                        onClick={() => setState((prev) => ({ ...prev, wantEditImages: !prev.wantEditImages }))}
                    >
                        {state.wantEditImages ? "Save" : "Edit"}
                    </Button>
                
                    {state.wantEditImages && (
                        <>
                            <input
                                type="file"
                                id="upload-images"
                                multiple
                                accept="image/*"
                                style={{ display: "none" }}
                                onChange={handleUpload}
                            />

                            <label htmlFor="upload-images">
                                <Button
                                    loading={state.loading}
                                    variant="contained"
                                    size="small"
                                    component="span"
                                    sx={{ bgcolor: "black" }}
                                >
                                    Upload New
                                </Button>
                            </label>
                        </>
                    )}
                </Box>

                {data.length > 0 ? (
                    <Box display="flex" alignItems="center" flexWrap="wrap" gap={2} my={4}>
                        {data.map((x, i) => (
                            <Box
                                width={200}
                                height={100}
                                position="relative"
                                key={i}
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

                                {state.wantEditImages && (
                                    <IconButton
                                    onClick={() => handleDelete(x)}
                                    loading={state.loading}
                                    sx={{
                                        position: "absolute",
                                        top: -20,
                                        right: -20,
                                        zIndex: 10,
                                    }}
                                    >
                                    <CancelIcon color="error" />
                                    </IconButton>
                                )}
                            </Box>
                        ))}
                    </Box>
                    ) : (
                    <Typography>No images</Typography>
                )}
            </AccordionDetails>
        </Accordion>
    )
}