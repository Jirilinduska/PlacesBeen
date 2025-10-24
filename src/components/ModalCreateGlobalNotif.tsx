"use client";

import { createGlobalNotif } from "@/app/actions"
import { Box, Button, Modal, TextField, Typography } from "@mui/material"
import { useRouter } from "next/navigation"
import { useSnackbar } from "notistack"
import { useState } from "react"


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


export const ModalCreateGlobalNotif = () => {

    const { enqueueSnackbar } = useSnackbar()
    const router = useRouter()

    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [err, setErr] = useState({
        title: false, 
        message: false
    })
    const [notifData, setNotifData] = useState({
        title: "",
        message: ""
    })

    const handleError = (value: "title" | "message", newValue: boolean) => {
        setErr((prev) => ({...prev, [value]: newValue}))
    }


    const handleSubmit = async() => {
        if(!notifData.title) {
            handleError("title", true)
            enqueueSnackbar("Please enter title", { variant: "error" })
            return
        }
        if(!notifData.message) {
            handleError("message", true)
            enqueueSnackbar("Please enter message", { variant: "error" })
            return
        }
        setLoading(true)
        const result = await createGlobalNotif(notifData.message, notifData.title)
        if(result.success) {
            enqueueSnackbar("Notification saved", { variant: "success" })
            setOpen(false)
            setNotifData({ message: "", title: "" })
            router.refresh()
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

  return (
    <>
        <Button 
            onClick={() => setOpen(true)} 
            sx={{ my: 2 }}
            size="small"
            variant="outlined"
            color="info"
        >
            Create notification
        </Button>

        <Modal open={open} onClose={() => setOpen(false)}>
            <Box sx={style}>
                <Typography fontWeight={600} mb={2} color="black" textAlign="center">Create global notification</Typography>

                <TextField 
                    label="Title"
                    value={notifData.title}
                    onChange={(e) => {
                        setNotifData((prev) => ({...prev, title: e.target.value}))
                        handleError("title", false)
                    }}
                    error={err.title}
                    fullWidth
                    size="small"
                    disabled={loading}
                    sx={{ mb: 2 }}
                />

                <TextField 
                    label="Message"
                    rows={4}
                    multiline
                    value={notifData.message}
                    onChange={(e) => {
                        setNotifData((prev) => ({...prev, message: e.target.value}))
                        handleError("message", false)
                    }}
                    error={err.message}
                    fullWidth
                    size="small"
                    disabled={loading}
                    sx={{ mb: 2 }}
                />

                <Button
                    fullWidth
                    color="success"
                    variant="contained"
                    size="small"
                    onClick={handleSubmit}
                    loading={loading}
                >
                    Save
                </Button>
            </Box>
        </Modal>

    </>
  );
};