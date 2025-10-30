"use client";

import { INewPlaceData } from "@/interfaces/interfaces"
import { Box, Button, IconButton, Typography } from "@mui/material"
import { useState } from "react"
import CancelIcon from '@mui/icons-material/Cancel';
import { deleteImageFromCloudinary } from "@/app/actions"
import { useSnackbar } from "notistack"
import { uploadImage } from "@/helpers/uploadImage"

export const UploadImages = ({ imgArray, setNewPlace } : { imgArray: string[], setNewPlace: React.Dispatch<React.SetStateAction<INewPlaceData>> }) => {

    const { enqueueSnackbar } = useSnackbar()

    const [state, setState] = useState({
        loading: false,
        errMsg: ""
    })

    const handleUpload = async(e: React.ChangeEvent<HTMLInputElement>) => {
        setState((prev) => ({...prev, loading: true}))
        const url = await uploadImage(e)
        if(!url) {
            enqueueSnackbar("Something went wrong", { variant: "error" })
            setState((prev) => ({...prev, loading: false}))
            return 
        }
        setNewPlace(prev => ({
            ...prev,
            images: [...prev.images, url]
        }))
        setState((prev) => ({...prev, loading: false}))
    }

    const handleDelete = async(imgUrl: string) => {
        setState((prev) => ({...prev, loading: true}))
        const res = await deleteImageFromCloudinary(imgUrl)
        if(res.success) {
            const newArr = imgArray.filter(x => x !== imgUrl)
            setNewPlace((prev) => ({...prev, images: newArr}))
        } else {
            enqueueSnackbar(res.errMsg, { variant: "error" })
        }
        setState((prev) => ({...prev, loading: false}))
    }

  return (
    <Box>

        <Box>
            <input
                type="file"
                id="upload-images"
                multiple
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleUpload}
            />

            <label htmlFor="upload-images">
                <Button size="small" disabled={imgArray.length === 2} loading={state.loading} variant="contained" component="span" sx={{ bgcolor: "black" }}>
                    {imgArray.length === 0 && "Upload Photos"}
                    {imgArray.length === 1 && "Upload More"}
                </Button>
            </label>
        </Box>

        {imgArray.length > 0 && <Typography fontSize={{ xs: 10, sm: 12 }} my={2}>Images {imgArray.length}/2</Typography>}

        {imgArray.length > 0 && 
        
            <Box display="flex" gap={1}>

                {imgArray.map((x, i) => (

                    <Box key={i} width={100} height={100} position="relative">

                        <IconButton 
                            onClick={() => handleDelete(x)} 
                            loading={state.loading} 
                            sx={{ position: "absolute", top: -20, right: -20 }}
                        >
                            <CancelIcon color="error" />
                        </IconButton>
                        
                        <img
                            key={i}
                            src={x}
                            alt={x}
                            className="w-full h-full"
                            style={{ objectFit: "cover" }}
                        />
                    </Box>
                ))}
            </Box>
        }

    </Box>
  );
};