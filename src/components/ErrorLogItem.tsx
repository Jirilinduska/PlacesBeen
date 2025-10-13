"use client";

import { borderRadius } from "@/constants/constants"
import { Box, Divider, Typography } from "@mui/material";
import { TimeAgo } from "./TimeAgo"
import { ButtonWithModal } from "./ButtonWithModal"
import { useState } from "react"
import DoneAllIcon from '@mui/icons-material/DoneAll';
import { markErrLogAsSolved } from "@/app/actions"
import { useSnackbar } from "notistack"
import Link from "next/link"
import { StatsItem } from "./StatsItem"
import ReportGmailerrorredIcon from '@mui/icons-material/ReportGmailerrorred'; // SOLVED
import ReportIcon from '@mui/icons-material/Report'; // PENDING

const ITEM_WIDHT = 100

type Props = {
    _id: string;
    message: string;
    route?: string;
    component?: string;
    action?: string;
    userID?: string;
    input?: { [key: string]: unknown } | string
    url?: string;
    env: string;
    createdAt: Date;
    isSolved: boolean
    showFull?: boolean
}

type ItemTextProps = {
  leftValue: string;
  rightValue: string;
}

const ItemText = ({ leftValue, rightValue } : ItemTextProps) => {
  return (
    <Box display="flex" alignItems="center">
      <Typography width={ITEM_WIDHT} fontWeight={600} fontSize={{ xs: 10, sm: 12 }}>
        {leftValue}:
      </Typography>
      <Typography fontSize={{ xs: 10, sm: 12 }}>{rightValue}</Typography>
    </Box>
  )
}

export const ErrorLogItem = ({ _id, createdAt, env, message, action, component, input, route, url, userID, isSolved, showFull } : Props) => {

    const { enqueueSnackbar } = useSnackbar()
    const [loading, setLoading] = useState(false)
    const [solved, setSolved] = useState(isSolved)

    const handleSolve = async() => {
        setLoading(true)
        const result = await markErrLogAsSolved(_id)
        if(!result.success) {
            setLoading(false)
            enqueueSnackbar(result.errMsg, { variant: "error" })
            return
        }
        setSolved(true)
        enqueueSnackbar("Error log updated", { variant: "success" })
        setLoading(false)
    }


    if(!showFull) {
        return (
            <Box 
                sx={{ cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between" }} 
                boxShadow={3} 
                borderRadius={borderRadius} 
                p={2} 
                mb={2}
                component={Link}
                href={`/app-dashboard/errors/${_id}`}
            >
                <Box>
                    <Typography fontSize={{ xs: 10, sm: 12, md: 14 }}>{message}</Typography>
                    <TimeAgo date={createdAt}/>
                </Box>
                <Typography fontWeight={600} color={isSolved ? "success" : "error"}>{isSolved ? "SOLVED" : "PENDING"}</Typography>
            </Box>
        )
    }

  return (
    <Box p={2} mb={4}>

      <Box mb={2} display="flex" alignItems="center" justifyContent="space-between" gap={2} flexDirection={{ xs: "column", md: "row" }}> 
        <StatsItem
          color="red"
          icon={<Typography fontSize={24}>🆔</Typography>}
          itemWidth="350px"
          mainTitle="Error ID"
          subTitle={_id}
          copyIcon
          copyValue={_id}
          copyValueMsg="Error ID"
          fontSizeSubtitle={10}
        />
        <StatsItem
          color={isSolved ? "green" : "red"}
          icon={isSolved ? <ReportGmailerrorredIcon/> : <ReportIcon/> }
          mainTitle={isSolved ? "SOLVED" : "PENDING"}
          subTitle="Status"
        />
      </Box>

      <Divider sx={{ my: 1 }} />
      <ItemText leftValue="Message" rightValue={message} />
      <Divider sx={{ my: 1 }} />
      <ItemText leftValue="Environment" rightValue={env} />
      <Divider sx={{ my: 1 }} />
      <ItemText leftValue="Timestamp" rightValue={createdAt.toLocaleString()} />
      <Divider sx={{ my: 1 }} />
      <ItemText leftValue="Route" rightValue={route || ""} />
      <Divider sx={{ my: 1 }} />
      <ItemText leftValue="Component" rightValue={component || ""} />
      <Divider sx={{ my: 1 }} />
      <ItemText leftValue="Action" rightValue={action || ""} />
      <Divider sx={{ my: 1 }} />
      <ItemText leftValue="UserID" rightValue={userID || ""} />
      <Divider sx={{ my: 1 }} />
      <ItemText leftValue="Url" rightValue={url || ""} />
      <Divider sx={{ my: 1 }} />

      <Box display="flex" alignItems="center">
        <Typography width={ITEM_WIDHT} fontWeight={600} fontSize={{ xs: 10, sm: 12 }}>
          Input:
        </Typography>
        <Typography
          fontSize={{ xs: 10, sm: 12 }}
          sx={{
            wordBreak: "break-word", 
            overflowWrap: "break-word",
            whiteSpace: "pre-wrap",
            maxWidth: "100%",
          }}
        >
          {input
            ? typeof input === "string"
              ? input
              : JSON.stringify(input, null, 2)
            : "{}"}
        </Typography>
      </Box>

      <Divider sx={{ my: 1 }} />

      {showFull && !solved &&(
        <Box mt={4}>
            <ButtonWithModal 
                btnTitle="Mark as solved"
                color="success"
                modalTitle="Mark this error log as solved?"
                onDelete={handleSolve}
                icon={<DoneAllIcon/>}
                loading={loading}
            />
        </Box>
      )}
    </Box>
  );
};
