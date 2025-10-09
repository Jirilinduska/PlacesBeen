"use client";

import { Box, Divider, IconButton, Tooltip, Typography } from "@mui/material"
import { useState } from "react"
import { useSnackbar } from "notistack"
import { IClerkUser, IUserRoles } from "@/interfaces/interfaces"
import { TimeAgo } from "./TimeAgo"
import BlockIcon from '@mui/icons-material/Block';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { deleteUserByAdmin, deleteUserImgByAdmin, getUserFromMongo, setUserLock, setUserRole } from "@/app/actions"
import { useRouter } from "next/navigation"
import { ButtonWithModal } from "./ButtonWithModal"
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium'; 
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import HideImageIcon from '@mui/icons-material/HideImage';
import { borderRadius } from "@/constants/constants"
import { useUser } from "@clerk/nextjs"
import { EllipsisText } from "./EllipsisText"
import { ButtonCopy } from "./ButtonCopy"

type Props = {
    userData: IClerkUser
}

const ITEM_WIDTH = 100

export const UserInfo = ({ userData } : Props) => {

    const { user: userAuth } = useUser()
    const { enqueueSnackbar } = useSnackbar()
    const router = useRouter()

    const [user, setUser] = useState<IClerkUser>(userData)
    const [loading, setLoading] = useState(false)

    const handleSetLock = async() => {
        setLoading(true)
        const message = user.locked
            ? `${user.username} has been unlocked.`
            : `${user.username} has been locked.`
        
        const result = await setUserLock(user.id)
        if(result.success) {
            setUser((prev) => ({...prev, locked: !prev.locked}))
            enqueueSnackbar(message, { variant: "success" })
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

    const handleDeleteImage = async() => {
        setLoading(true)
        const result = await deleteUserImgByAdmin(user.id)
        if(result.success) {
            setUser((prev) => ({...prev, imageUrl: ""}))
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

    const handleDeleteUser = async() => {
        setLoading(true)
        const result = await deleteUserByAdmin(user.id)
        if(result.success) {
            enqueueSnackbar("User deleted", { variant: "success" })
            router.push("/app-dashboard/users")
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

    const handleUserRole = async(newRole: IUserRoles, userID: string) => {
        setLoading(true)
        const result = await setUserRole(newRole, userID)
        if(result.success) {
            setUser((prev) => ({...prev, role: newRole }))
            enqueueSnackbar("Saved", { variant: "success" })
        } else {
            enqueueSnackbar(result.errMsg, { variant: "error" })
        }
        setLoading(false)
    }

    if(!userAuth) return null

  return (
    <Box>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
            <Box display="flex" gap={2} alignItems="center">
                <Box height={50} width={50}>
                    <img
                        className="w-full h-full rounded-full"
                        alt={user.username || ""}
                        src={user.imageUrl || "/images/default_avatar.png"}
                    />
                </Box>
                <Typography fontWeight={600}>{user.username || "No Username"}</Typography>
            </Box>

            <Box>
                {user.role !== "user" && 
                    <Box p={1} boxShadow={3} borderRadius={borderRadius} bgcolor="mintcream" width={100}>
                        <Typography textAlign="center" fontWeight={600} fontSize={12}>
                            {user.role === "admin" && "Admin" }
                            {user.role === "subadmin" && "Sub Admin" }
                        </Typography>
                    </Box>
                }
            </Box>
        </Box>

        <Box mb={4}>
            <Box display="flex" alignItems="center">
                <Typography width={ITEM_WIDTH}>Status:</Typography>
                <Typography fontWeight={600} color={user.locked ? "error" : "success"}>{user.locked ? "Locked" : "Active"}</Typography>
            </Box>

            <Divider sx={{ my: 1 }} />

            <Box display="flex" alignItems="center">
                <Typography width={ITEM_WIDTH}>UserID:</Typography>
                <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
                    <EllipsisText textValue={user.id} maxWidth={{ xs: 150, sm: "100%" }}/>
                    <ButtonCopy copyValue={user.id} />
                </Box>
                {/* <EllipsisText textValue={user.id} maxWidth={{ xs: 200 }}/> */}
                {/* <Typography>{user.id}</Typography> */}
            </Box>

            <Divider sx={{ my: 1 }} />

            <Box display="flex" alignItems="center">
                <Typography width={ITEM_WIDTH}>First name:</Typography>
                <Typography>{user.firstName}</Typography>
            </Box>

            <Divider sx={{ my: 1 }} />

            <Box display="flex" alignItems="center">
                <Typography width={ITEM_WIDTH}>Last name:</Typography>
                <Typography>{user.lastName}</Typography>
            </Box>

            <Divider sx={{ my: 1 }} />

            <Box display="flex" alignItems="center">
                <Typography width={ITEM_WIDTH}>Created:</Typography>
                {user.createdAt && <TimeAgo date={new Date(user.createdAt)}/>}
            </Box>

            <Divider sx={{ my: 1 }} />

            <Box display="flex" alignItems="center">
                <Typography width={ITEM_WIDTH}>Last active:</Typography>
                {user.lastActiveAt && <TimeAgo date={new Date(user.lastActiveAt)}/>}
            </Box>

            <Divider sx={{ my: 1 }} />

            <Box display="flex" alignItems="center">
                <Typography width={ITEM_WIDTH}>Last sign in:</Typography>
                {user.lastSignInAt && <TimeAgo date={new Date(user.lastSignInAt)}/>}
            </Box>

            <Divider sx={{ my: 1 }} />
        </Box>

        <Box display="flex" alignItems="center" gap={1}>
            {!user.locked && 
                <>
                    <Tooltip title={user.role === "admin" ? "Remove admin rights" : "Give admin rights"}>
                        <IconButton
                            disabled={userAuth.publicMetadata.role === "subadmin"}
                            onClick={() => {
                                if(user.role === "admin") {
                                    handleUserRole("user", user.id)
                                } else {
                                    handleUserRole("admin", user.id)
                                }
                            }}
                        >
                            <WorkspacePremiumIcon color={user.role === "admin" ? "error" : "success"} />
                        </IconButton>
                    </Tooltip> 

                    <Tooltip title={user.role === "subadmin" ? "Remove subadmin rights" : "Give subadmin rights"}>
                        <IconButton
                            disabled={userAuth.publicMetadata.role === "subadmin"}
                            onClick={() => {
                                if(user.role === "subadmin") {
                                    handleUserRole("user", user.id)
                                } else {
                                    handleUserRole("subadmin", user.id)
                                }
                            }}
                        >
                            <RemoveRedEyeIcon color={user.role === "subadmin" ? "error" : "success"} />
                        </IconButton>
                    </Tooltip> 
                </>
            }


            <ButtonWithModal
                btnTitle={user.locked ? "Unlock user" : "Lock user"}
                color={user.locked ? "success" : "error"}
                modalTitle={user.locked ? "Unlock user?" : "Lock user"}
                iconButton
                loading={loading}
                icon={<BlockIcon />}
                onDelete={handleSetLock}
            />

            <ButtonWithModal
                btnTitle="Delete profile image"
                iconButton
                modalTitle="Delete user's profile image?"
                onDelete={handleDeleteImage}
                loading={loading}
                icon={<HideImageIcon/>}
                color="error"
            />

            <ButtonWithModal
                btnTitle="Delete user"
                modalTitle="Delete user?"
                iconButton
                onDelete={handleDeleteUser}
                loading={loading}
                icon={<DeleteForeverIcon/>}
                color="error"
            />

        </Box>
    </Box>
  );
};