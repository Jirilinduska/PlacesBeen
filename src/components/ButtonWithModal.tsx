


"use client";

import { Button, IconButton, Tooltip } from "@mui/material"
import { useState } from "react"
import { ModalAreYouSure } from "./ModalAreYouSure"

type Props = {
    onDelete: () => void
    loading?: boolean
    btnTitle: string
    modalTitle: string
    icon?: React.ReactNode
    color: "error" | "info" | "success" | "warning"
    iconButton?: boolean
    disabled?: boolean
}

export const ButtonWithModal = ({ onDelete, loading, btnTitle, modalTitle, icon, color, iconButton, disabled } : Props) => {

    const [open, setOpen] = useState(false)
    const toggleOpen = () => setOpen(prev => !prev)

  return (
    <>
        <ModalAreYouSure
            onClose={toggleOpen}
            onDecline={toggleOpen}
            onSubmit={onDelete}
            open={open}
            title={modalTitle}
            loading={loading}
        />

        {iconButton
            ? 
              <Tooltip title={btnTitle}>
                <IconButton onClick={toggleOpen} loading={loading} color={color} disabled={disabled}>
                    {icon}
                </IconButton>
              </Tooltip>
            
            :        
                <Button
                    color={color}
                    variant="contained"
                    size="small"
                    onClick={toggleOpen}
                    loading={loading}
                    startIcon={icon}
                    disabled={disabled}
                >
                    {btnTitle}
                </Button>
        }

    </>
  );
};