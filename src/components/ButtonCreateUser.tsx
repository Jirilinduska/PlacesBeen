"use client";

import { createUserByAdmin } from "@/app/actions"
import { Box, Button, Checkbox, FormControlLabel, Modal, TextField, Typography } from "@mui/material"
import { useRouter } from "next/navigation"
import { useSnackbar } from "notistack"
import { useState } from "react"

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: "90%", sm: 500, md: 600 },
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
}



export const ButtonCreateUser = () => {

    const { enqueueSnackbar } = useSnackbar()
    const router = useRouter()

    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [canBeDeleted, setCanBeDeleted] = useState(true)
    const [newUser, setNewUser] = useState({
        username: "",
        emailAdress: "",
        password: "",
        firstName: "",
        lastName: "",
    })

    const handleChangeChecked = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCanBeDeleted(event.target.checked);
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setNewUser((prev) => ({...prev, [name]: value}))
    }


    const handleSubmit = async() => {
        setLoading(true)
        const result = await createUserByAdmin(newUser.username, newUser.emailAdress, newUser.password, canBeDeleted ,newUser.firstName, newUser.lastName)
        if(result.success) {
            enqueueSnackbar(`User "${newUser.username}" created`, { variant: "success" })
            setNewUser({ username: "", emailAdress: "", password: "", firstName: "", lastName: "" })
            setCanBeDeleted(true    )
            router.refresh()
            setOpen(false)
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

  return (
    <>
        <Button
            variant="contained"
            color="info"
            size="small"
            onClick={() => setOpen(true)}
            loading={loading}
        >
            Create user
        </Button>

        <Modal open={open} onClose={() => setOpen(false)}>
            <Box sx={style}>
                <Typography mb={4} fontWeight={600} color="black" textAlign="center">Create user</Typography>
                
                <TextField 
                    label="Username"
                    name="username"
                    onChange={handleChange}
                    required
                    fullWidth
                    size="small"
                    sx={{ mb: 2 }}
                />

                <TextField 
                    label="Email"
                    name="emailAdress"
                    disabled={loading}
                    required
                    onChange={handleChange}
                    fullWidth
                    size="small"
                    sx={{ mb: 2 }}
                />

                <TextField 
                    label="Password"
                    name="password"
                    disabled={loading}
                    required
                    onChange={handleChange}
                    fullWidth
                    size="small"
                    sx={{ mb: 2 }}
                />

                <Box display="flex" justifyContent="space-between" gap={1}>
                    <TextField 
                        label="First name"
                        name="firstName"
                        disabled={loading}
                        onChange={handleChange}
                        fullWidth
                        size="small"
                        sx={{ mb: 2 }}
                    />

                    <TextField 
                        label="Last name"
                        name="lastName"
                        disabled={loading}
                        onChange={handleChange}
                        fullWidth
                        size="small"
                        sx={{ mb: 2 }}
                    />
                </Box>

                <FormControlLabel
                    control={
                        <Checkbox
                        checked={canBeDeleted}
                        onChange={handleChangeChecked}
                        />
                    }
                    label="Deletable"
                    sx={{ color: "black" }}
                />

                <Button
                    variant="contained"
                    color="success"
                    disabled={!newUser.username || !newUser.emailAdress || !newUser.password}
                    size="small"
                    onClick={handleSubmit}
                    loading={loading}
                    sx={{ display: "block", mt: 2 }}
                >
                    Create User
                </Button>
            
            </Box>
        </Modal>
    </>
  );
};