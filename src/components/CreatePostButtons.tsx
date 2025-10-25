"use client";

import { useCreatePost } from "@/context/useCreatePostContext"
import { Box, Button } from "@mui/material"

export const CreatePostButtons = () => {

    const { step, incStep, decStep, isIncButtonDisabled, handleSubmit, loading } = useCreatePost()

  return (

    <Box display="flex" alignItems="center" justifyContent="center" gap={2} mb={4}>

        <Button 
            variant="contained"
            sx={{ width: 100 }}
            disabled={step === "trip_type"}
            onClick={decStep}
            loading={loading}
        >
            Back
        </Button>

        {step === "preview"
            ? (
                <Button
                    variant="contained"
                    color="success"
                    onClick={handleSubmit}
                    loading={loading}
                >
                    Save
                </Button>
            )
            : (
                <Button
                    variant="contained"
                    onClick={incStep}
                    disabled={isIncButtonDisabled()}
                    loading={loading}
                >
                    Next
                </Button>
            )
        }
    </Box>
  );
};