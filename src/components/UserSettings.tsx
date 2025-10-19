"use client"

import { Box } from "@mui/material"
import { ChangeUserName } from "./ChangeUserName"
import { ChangeProfileImage } from "./ChangeProfileImage"
import { ButtonWithModal } from "./ButtonWithModal"
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { useState } from "react"
import { useUser } from "@clerk/clerk-react"
import { deleteUserForever } from "@/app/actions"
import { useRouter } from "next/navigation"
import { useSnackbar } from "notistack"

export const UserSettings = () => {

  const { user } = useUser()
  const router = useRouter()
  const { enqueueSnackbar } = useSnackbar()
  const [loading, setLoading] = useState(false)

  const handleDelete = async() => {
    if(!user) return
    const result = await deleteUserForever(user.id)
    if(result.success) {
      await user.reload()
      router.push("/")
    } else {
      enqueueSnackbar(result.errMsg, { variant: "error" })
    }
    setLoading(false)
  }

  return (
    <Box width={{ xs: "100%", sm: "70%", md: "30%" }} my={6}>
        
        <Box mb={2}>
          <ChangeUserName />
        </Box>

        <ChangeProfileImage />

        <Box my={4} textAlign="center">
            <ButtonWithModal 
              btnTitle="Delete account"
              color="error"
              modalTitle="Delete your account forever?"
              onDelete={handleDelete}
              icon={<DeleteForeverIcon/>}
              loading={loading}
            />
        </Box>
    </Box>
  );
};