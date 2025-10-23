"use client";

import { Box, Button, Modal, TextField, Typography } from "@mui/material"
import { useState } from "react"


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
}


export const ModalCreateGlobalNotif = () => {

    const [open, setOpen] = useState(false)
    const [notifData, setNotifData] = useState({
        title: "",
        message: ""
    })

  return (
    <>
        <Button onClick={() => setOpen(true)} sx={{ my: 2 }}>Create global notif</Button>

        <Modal open={open} onClose={() => setOpen(false)}>
            <Box sx={style}>
                <Typography fontWeight={600} mb={2} color="black" textAlign="center">Create global notification</Typography>

                <TextField 
                    label="Title"
                    value={notifData.title}
                    onChange={(e) => setNotifData((prev) => ({...prev, title: e.target.value}))}
                    // error={error}
                    helperText={"Username must be at least 3 characters long"}
                    fullWidth
                    size="small"
                    // disabled={loading}
                    sx={{ mb: 2 }}
                />

                <TextField 
                    label="Message"
                    value={notifData.message}
                    onChange={(e) => setNotifData((prev) => ({...prev, message: e.target.value}))}
                    // error={error}
                    helperText={"Username must be at least 3 characters long"}
                    fullWidth
                    size="small"
                    // disabled={loading}
                    sx={{ mb: 2 }}
                />

                <Button
                    fullWidth
                    color="success"
                    variant="contained"
                    size="small"
                    // disabled={username.length < 3}
                    // onClick={handleSubmit}
                    // loading={loading}
                >
                    Save
                </Button>

                <Button
                    fullWidth
                    color="success"
                    variant="contained"
                    size="small"
                    // disabled={username.length < 3}
                    // onClick={handleSubmit}
                    // loading={loading}
                >
                    Save & Send
                </Button>
            </Box>
        </Modal>

    </>
  );
};