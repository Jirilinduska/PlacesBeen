"use client";

import { useCreatePost } from "@/context/useCreatePostContext"
import { UploadImages } from "./UploadImages"
import { Chip } from "@mui/material"
import { CreatePostErrMsg } from "./CreatePostErrMsg"

export const CreatePostUploadImages = () => {

    const { newPlaceData, setNewPlaceData, step, errs } = useCreatePost()
    if(step !== "upload_images") return null

  return (
    <>
        <Chip variant="filled" color="info" label="Upload images of your trip" sx={{ fontWeight: 600, fontSize: 14, p: 1, mb: 2 }}></Chip>

        <CreatePostErrMsg errMsg={errs.images ? "Please upload atleast one image" : ""} />

        <UploadImages 
            imgArray={newPlaceData.images}
            setNewPlace={setNewPlaceData}
        />
    </>
  );
};