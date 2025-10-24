"use client";

import { Box, Button, IconButton, Modal, TextField, Tooltip, Typography } from "@mui/material"
import { useState } from "react"
import ReplayCircleFilledIcon from '@mui/icons-material/ReplayCircleFilled';
import { searchUsersFromClerk, sendGlobalNotif } from "@/app/actions"
import { useSnackbar } from "notistack"
import { ISearchClerkUsers } from "@/interfaces/interfaces"
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import { useRouter } from "next/navigation"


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

type Props = {
    beenSent: boolean
    notifTitle: string
    notifID: string
}

export const ModalSendGlobalNotif = ({ beenSent, notifTitle, notifID } : Props) => {

    const { enqueueSnackbar } = useSnackbar()
    const router = useRouter()

    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState("")
    const [usersArr, setUsersArr] = useState<ISearchClerkUsers[]>([])
    const [toUsers, setToUsers] = useState<string[]>([])

    const handleUser = (userID: string) => {
        if(toUsers.includes(userID)) {
            const newArr = toUsers.filter(x => x !== userID)
            setToUsers(newArr)
        } else {
            setToUsers((prev) => [...prev, userID])  
        }
    }

    const handleSearchUsernameClerk = async(value: string) => {
        if (!value.trim()) { 
            setUsersArr([])
            return
        }
        const result = await searchUsersFromClerk(value)
        if(result.success) {
            setUsersArr(result.users)
        }
    }

    const handleSend = async() => {
        setLoading(true)
        const result = await sendGlobalNotif(notifID, toUsers)
        if(result.success) {
            const resultMessage = 
                toUsers.length === 0 ? "to all users" : `to ${toUsers.length} users`
            enqueueSnackbar(`Notification send ${resultMessage}`, { variant: "success" })
            setOpen(false)
            router.refresh()
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

  return (
    <>
        <Tooltip title={beenSent ? "Re-Send" : "Send"}>
            <IconButton onClick={() => setOpen(true)} color={beenSent ? "info" : "success"}>
                <ReplayCircleFilledIcon />
            </IconButton>
        </Tooltip>

        <Modal open={open} onClose={() => setOpen(false)}>
            <Box sx={style}>
                <Typography fontWeight={600} color="black" textAlign="center">Send notification</Typography>
                <Typography mb={2} color="black" textAlign="center">{`"${notifTitle}"`}</Typography>

                <TextField 
                    fullWidth 
                    size="small" 
                    label="Search users" 
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        handleSearchUsernameClerk(e.target.value)
                    }}
                />

                <Box my={2}>
                    {usersArr.map((x) => 
                        <Box key={x.id} display="flex" mb={1} alignItems="center" justifyContent="space-between" color="black">
                            <Box display="flex" alignItems="center" gap={1}>
                                <img width={20} height={20} src={x.imageUrl} alt={x.username} />
                                <Typography>{x.username}</Typography>
                            </Box>
                            <Button
                                color={toUsers.includes(x.id) ? "error" : "success"}
                                onClick={() => handleUser(x.id)}
                                size="small"
                                variant="contained"
                            >
                                {toUsers.includes(x.id)
                                    ? <RemoveCircleIcon fontSize="small" />
                                    : <AddCircleIcon fontSize="small" />
                                }
                            </Button>
                        </Box>
                    )}
                </Box>

                <Button
                    fullWidth
                    color="success"
                    variant="contained"
                    size="small"
                    onClick={handleSend}
                    loading={loading}
                >
                    {toUsers.length === 0 ? "Send to all users" : `Send to ${toUsers.length} users`}
                </Button>
            </Box>
        </Modal>

    </>
  );
};