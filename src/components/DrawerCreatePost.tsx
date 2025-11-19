
"use client";

import { Box, Button, Drawer, IconButton, Tooltip, Typography } from "@mui/material"
import AddIcon from '@mui/icons-material/Add'
import StepperCreatePost from "./StepperCreatePost"
import { useCreatePost } from "@/context/useCreatePostContext"
import { CreatePostType } from "./CreatePostType"
import { CreatePostPlaceInfo } from "./CreatePostPlaceInfo"
import { CreatePostUploadImages } from "./CreatePostUploadImages"
import { CreatePostNote } from "./CreatePostNote"
import { CreatePostButtons } from "./CreatePostButtons"
import { CreatePostPreview } from "./CreatePostPreview"
import CancelIcon from '@mui/icons-material/Cancel';

export const DrawerCreatePost = () => {

    const { open, toggleOpen } = useCreatePost()

  return (
    <>
        <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={toggleOpen}
            sx={{
                borderRadius: "20px",
                textTransform: "none",
                fontWeight: 600,
                padding: "6px 14px",
            }}
        >
            New Trip
        </Button>

        <Drawer anchor="right" open={open} onClose={toggleOpen}>

            <Box width={{ xs: "100vw", md: 700, lg: 900 }} px={1} py={4} display="flex" flexDirection="column" gap={2} minHeight="100vh" height="100%">

                <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Typography fontWeight={600} fontSize={16}>Create post</Typography>
                    <Tooltip title="Close">
                        <IconButton onClick={toggleOpen}>
                            <CancelIcon color="error" />
                        </IconButton>
                    </Tooltip>
                </Box>

                <StepperCreatePost />

                <Box display="flex" alignItems="center" justifyContent="center" height="100%" flexDirection="column">
                    <CreatePostType />
                    <CreatePostPlaceInfo />
                    <CreatePostUploadImages />
                    <CreatePostNote />
                    <CreatePostPreview />
                </Box>

                <CreatePostButtons />
            </Box>
        </Drawer>
    </>
  );
};

