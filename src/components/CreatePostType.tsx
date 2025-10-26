"use client";

import { useCreatePost } from "@/context/useCreatePostContext"
import { Button, Chip, Typography } from "@mui/material"
import { CreatePostErrMsg } from "./CreatePostErrMsg"

export const CreatePostType = () => {

    const { updateData, handleBeenThereClick, step, errs, toggleErrs, newPlaceData, beenThereClick, setStep } = useCreatePost()

    if(step !== "trip_type") return null

  return (
    <>
        <Chip variant="filled" color="info" label="Select trip type" sx={{ fontWeight: 600, fontSize: 14, p: 1 }}></Chip>

        <CreatePostErrMsg errMsg={errs.beenThere ? "Please select post type" : ""} />

        <Button 
            onClick={() => {
                updateData("beenThere", true)
                handleBeenThereClick()
                toggleErrs("beenThere", false)
                setStep("place_info")
            }} 
            sx={{ width: 210, mb: 2 }} 
            variant={newPlaceData.beenThere && beenThereClick ? "contained" : "outlined"}
            color={errs.beenThere ? "error" : "info"}
            size="small"
        >
            Place I visited
        </Button>
        <Button 
            onClick={() => {
                updateData("beenThere", false)
                handleBeenThereClick()
                toggleErrs("beenThere", false)
                setStep("place_info")
            }}  
            sx={{ width: 210 }} 
            variant={!newPlaceData.beenThere && beenThereClick ? "contained" : "outlined"}
            size="small"
            color={errs.beenThere ? "error" : "info"}
        >
            Place I want to visit
        </Button>
    </>
  );
};