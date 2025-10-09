"use client";

import { IconButton, Tooltip } from '@mui/material'
import { useSnackbar } from 'notistack'
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

type Props = {
    copyValue: string
    copyValueName?: string
}

export const ButtonCopy = ({ copyValue, copyValueName = "UserID" } : Props) => {

    const { enqueueSnackbar } = useSnackbar()

    const handleCopy = async() => {
        try {
            await navigator.clipboard.writeText(copyValue)
            enqueueSnackbar(`${copyValueName} copied`, { variant: "success" })
        } catch (error) {
            console.log(error)
            enqueueSnackbar("Something went wrong", { variant: "error" })
        }
    }

  return (
    <Tooltip title="Copy">
        <IconButton onClick={handleCopy}>
            <ContentCopyIcon fontSize='small'/>
        </IconButton>
    </Tooltip>
  );
};