"use client";

import { completeProfileSignUp } from "@/app/actions"
import { useUser } from "@clerk/nextjs"
import { Box, Button, Modal, TextField, Typography } from "@mui/material"
import { useSnackbar } from "notistack"
import { useEffect, useState } from "react"

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: "95%", sm: 400 },
    px: { xs: 2, sm: 4 },
    py: 4,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
}

export const ModalCompleteProfile = () => {

    const { user } = useUser()
    const { enqueueSnackbar } = useSnackbar()

    const [username, setUsername] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [isSaved, setIsSaved] = useState(false)
    const [open, setOpen] = useState(false)

    const onClose = () => setOpen(false)

    const handleClose = () => {
        if(username.length < 3) {
            setError(true)
        } else if (isSaved){
            onClose()
        }
    }

    const handleSubmit = async() => {
        if(!user) return
        setLoading(true)
        const result = await completeProfileSignUp(user.id, username.trim())
        if(result.success) {
            enqueueSnackbar("Username set", { variant: "success" })
            await user.reload()
            setIsSaved(true)
            onClose()
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

    useEffect(() => {
        if(!user) return
        if (!user.username || user.username.trim() === "") {
            setOpen(true)
          }
    }, [user])

  return (
    <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
            <Typography fontWeight={600} color="black" textAlign="center">Please complete your profile</Typography>

            <TextField 
                label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                error={error}
                helperText={"Username must be at least 3 characters long"}
                fullWidth
                size="small"
                disabled={loading}
                sx={{ my: 4 }}
            />

            <Button
                fullWidth
                color="success"
                variant="contained"
                size="small"
                disabled={username.length < 3}
                onClick={handleSubmit}
                loading={loading}
            >
                Save
            </Button>
        </Box>
    </Modal>
  );
};