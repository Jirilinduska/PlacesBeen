"use client";

import { Box, Divider, IconButton, Tooltip, Typography } from "@mui/material"
import { useState } from "react"
import { useSnackbar } from "notistack"
import { IClerkUser, IUserRoles } from "@/interfaces/interfaces"
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { deleteUserByAdmin, deleteUserImgByAdmin, setUserLock, setUserRole } from "@/app/actions"
import { useRouter } from "next/navigation"
import { ButtonWithModal } from "./ButtonWithModal"
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium'; 
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import HideImageIcon from '@mui/icons-material/HideImage';
import { useUser } from "@clerk/nextjs"
import { StatsItem } from "./StatsItem"
import LockOutlineIcon from '@mui/icons-material/LockOutline'; // Locked
import LockOpenIcon from '@mui/icons-material/LockOpen'; // Unlocked
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';
import SettingsAccessibilityIcon from '@mui/icons-material/SettingsAccessibility';

const handleRoleText = (role: IUserRoles | null) => {
    if(role === "user") return 
    if(role === "admin") {
        return { text: "Admin", icon: <WorkspacePremiumIcon /> }
    }
    if(role === "subadmin") {
        return { text: "Sub Admin", icon: <RemoveRedEyeIcon/> }
    }
}

type Props = {
    userData: IClerkUser
}

export const UserInfo = ({ userData } : Props) => {

    dayjs.extend(relativeTime)

    const { user: userAuth } = useUser()
    const { enqueueSnackbar } = useSnackbar()
    const router = useRouter()

    const [user, setUser] = useState<IClerkUser>(userData)
    const [loading, setLoading] = useState(false)

    const roleInfo = handleRoleText(user.role)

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
        <Box display="flex" alignItems="center" mb={2}>
            <Box display="flex" gap={2} alignItems="center">
                <Box height={80} width={80}>
                    <img
                        className="w-full h-full rounded-full"
                        alt={user.username || ""}
                        src={user.imageUrl || "/images/default_avatar.png"}
                    />
                </Box>
                <Typography fontWeight={600} fontSize={16}>{user.username || "No Username"}</Typography>
            </Box>
        </Box>

        <Box mb={4} display="flex" alignItems="center" gap={2}>
            <StatsItem
                color="red"
                href=""
                icon={<Typography fontSize={24}>🆔</Typography>}
                itemWidth="350px"
                mainTitle="User ID"
                subTitle={user.id}
                copyIcon
                copyValue={user.id}
                fontSizeSubtitle={10}
            />
        </Box>


        <Box mb={4}>

            <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
                <StatsItem
                    color={user.locked ? "red" : "green"}
                    icon={user.locked ? <LockOutlineIcon/> : <LightbulbIcon/>}
                    mainTitle={user.locked ? "Locked" : "Active"}
                    subTitle="Status"
                />

                {user.role !== "user" && 
                    <StatsItem
                        color="teal"
                        icon={roleInfo?.icon}
                        mainTitle={roleInfo?.text}
                        subTitle="Role"
                    />
                }
            </Box>

            <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
                <StatsItem 
                    icon={<EmojiPeopleIcon />}
                    mainTitle={user.firstName || "___"}
                    subTitle="First name"
                    color="orange"
                />

                <StatsItem 
                    icon={<SettingsAccessibilityIcon />}
                    mainTitle={user.lastName || "___"}
                    subTitle="Last name"
                    color="purple"
                />
            </Box>

            <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
                <StatsItem 
                    icon={<CalendarMonthIcon />}
                    mainTitle={new Date(user.createdAt).toLocaleDateString()}
                    subTitle="Joined on"
                    color="blue"
                />

                <StatsItem 
                    icon={<AccessTimeIcon />}
                    mainTitle={`${dayjs().diff(user.createdAt, "day")} days`}
                    subTitle="Member for"
                    color="cyan"
                />
            </Box>
        </Box>

        <Divider sx={{ my: 2 }}/>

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
                icon={!user.locked ? <LockOutlineIcon/> : <LockOpenIcon/>}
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