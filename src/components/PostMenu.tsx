"use client";

import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem } from "@mui/material"
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useState } from "react"
import { Delete, Edit, Report, Share } from "@mui/icons-material"
import { isContentMine } from "@/helpers/isContentMine"
import { useAuth } from "@clerk/nextjs"
import { useSnackbar } from "notistack"
import { ModalAreYouSure } from "./ModalAreYouSure"
import { ModalCreateReport } from "./ModalCreateReport"
import { appURL } from "@/constants/constants"
import BeenhereIcon from '@mui/icons-material/Beenhere';
import { usePathname, useRouter } from "next/navigation"
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

type Props = {
    postID: string, 
    createdBy: string
    onDelete: () => Promise<void>
    loading?: boolean  
    beenThere?: boolean  
    isPreview?: boolean
}

export const PostMenu = ({ postID, createdBy, onDelete, loading, beenThere, isPreview } : Props) => {

    const router = useRouter()
    const { userId } = useAuth()
    const { enqueueSnackbar } = useSnackbar()
    const pathamae = usePathname()

    const [deleteModal, setDeleteModal] = useState(false)
    const [reportModal, setReportModal] = useState(false)
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const open = Boolean(anchorEl)

    const isPostPage = pathamae.includes("post")

    const toggleDeleteModal = () => setDeleteModal(prev => !prev)
    const toggleReportModal = () => setReportModal(prev => !prev)
    
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        if(isPreview) return
        setAnchorEl(event.currentTarget)
    }
    const handleClose = () => setAnchorEl(null)

    const handleCopyClick = async() => {
        try {
            await navigator.clipboard.writeText(`${appURL}/post/${postID}`)
            enqueueSnackbar("Post URL copied", { variant: "success" })
            handleClose()
        } catch (error) {
            enqueueSnackbar("Something went wrong.", { variant: "error" })
        }
    }

    const handlePostPageClick = () => {
        handleClose()
        router.push(`/post/${postID}`)
    }

    const handleEditClick = () => {
        handleClose()
        router.push(`/post/${postID}/edit`)
    }

    const handleVisitedClick = () => {
        handleClose()
        router.push(`/post/${postID}/visited`)
    }

    const handleDeleteClick = () => {
        handleClose()
        toggleDeleteModal()
    }

    const handleReportClick = () => {
        handleClose()
        toggleReportModal()
    }
    

  return (
    <>

        <ModalAreYouSure 
            open={deleteModal} 
            onClose={toggleDeleteModal}
            onDecline={toggleDeleteModal}
            onSubmit={onDelete}
            title="Delete this post?"
            loading={loading}
        />

        <ModalCreateReport
            onClose={toggleReportModal}
            open={reportModal}
            postID={postID}
        />


        <IconButton
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}
        >
            <MoreVertIcon fontSize="small" />
        </IconButton>

        <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            slotProps={{
                list: {
                    'aria-labelledby': 'basic-button',
                },
            }}
        >

            {!isPostPage && <MenuItem onClick={handlePostPageClick}>
                <ListItemIcon>
                    <OpenInNewIcon fontSize="small" color="action" />
                </ListItemIcon>
                <ListItemText className="text-black">Open in new tab</ListItemText>
            </MenuItem>}

            <MenuItem onClick={handleCopyClick}>
                <ListItemIcon>
                    <Share fontSize="small" />
                </ListItemIcon>
                <ListItemText>Share</ListItemText>
            </MenuItem>

            {userId && isContentMine(userId, createdBy) && 
                    <MenuItem onClick={handleEditClick}>
                        <ListItemIcon>
                            <Edit fontSize="small" color="action" />
                        </ListItemIcon>
                        <ListItemText className="text-black">Edit</ListItemText>
                    </MenuItem>
            }
            

            {userId && isContentMine(userId, createdBy) && !beenThere && 
                <MenuItem onClick={handleVisitedClick}>
                    <ListItemIcon>
                        <BeenhereIcon fontSize="small" color="success" />
                    </ListItemIcon>
                    <ListItemText className="text-green-500">Mark as visited</ListItemText>
                </MenuItem>
            }

            {userId && isContentMine(userId, createdBy) && 
                    <MenuItem onClick={handleDeleteClick}>
                    <ListItemIcon>
                        <Delete fontSize="small" color="error" />
                    </ListItemIcon>
                    <ListItemText className="text-red-500">Delete</ListItemText>
                </MenuItem>
            }

            {userId && !isContentMine(userId, createdBy) &&  
                <MenuItem onClick={handleReportClick}>
                    <ListItemIcon>
                        <Report fontSize="small" color="error" />
                    </ListItemIcon>
                    <ListItemText className="text-red-500">Report</ListItemText>
                </MenuItem>
            }
      </Menu>
    </>
  );
};