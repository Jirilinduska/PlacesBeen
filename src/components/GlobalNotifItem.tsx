
"use client";

import { borderRadius } from "@/constants/constants"
import { Box, Typography } from "@mui/material"
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { TimeAgo } from "./TimeAgo"
import { ModalSendGlobalNotif } from "./ModalSendGlobalNotif"
import { deleteGlobalNotif } from "@/app/actions"
import { useState } from "react"
import { useSnackbar } from "notistack"
import { ButtonWithModal } from "./ButtonWithModal"

type Props = {
    title: string
    message: string
    createdAt: Date
    beenSent?: boolean
    showButtons?: boolean
    notifID: string
}

export const GlobalNotifItem = ({ title, message, createdAt, beenSent, showButtons, notifID } : Props) => {

    const { enqueueSnackbar } = useSnackbar()
    const [isDeleted, setIsDeleted] = useState(false)

    const deleteNotif = async() => {
        const result = await deleteGlobalNotif(notifID)
        if(result.success) {
            enqueueSnackbar("Global notification deleted", { variant: "success" })
            setIsDeleted(true)
        }
    }

    if(isDeleted) return null

  return (
    <Box boxShadow={3} p={2} mb={4} borderRadius={borderRadius}>

        <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center" gap={1}>
                <Box>
                    <img
                        width={50}
                        height={50}
                        className="rounded-full"
                        src="/images/earth_logo.png"
                        alt="notification_image"
                    />
                </Box>   
                <Typography fontSize={14} fontWeight={600}>{title}</Typography>
            </Box>
            <Box display={{ xs: "none", sm: "block" }}>
                <TimeAgo date={createdAt} />
            </Box>
        </Box>

        <Typography sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }} fontSize={14}>{message}</Typography>

        <Box mt={2}>
            
            <Box display="flex" alignItems="center" justifyContent="space-between">
                
                {showButtons && 
                    <Box>    
                        <ModalSendGlobalNotif 
                            beenSent={beenSent || false} 
                            notifTitle={title}
                            notifID={notifID}
                        />
                            
                        <ButtonWithModal
                            btnTitle="Delete"
                            color="error"
                            modalTitle="Delete this notification?"
                            onDelete={deleteNotif}
                            iconButton
                            icon={<DeleteForeverIcon />}
                        />
                    </Box>
                }

                    <Box display={{ xs: "flex", sm: "none" }} justifyContent="end">
                        <TimeAgo date={createdAt} />
                    </Box>
                </Box>

        </Box>
    </Box>
  );
};