"use client";

import { Box } from "@mui/material"
import { ModalCreateGlobalNotif } from "./ModalCreateGlobalNotif"
import { GlobalNotifItem } from "./GlobalNotifItem"
import { useEffect, useState } from "react"
import NothingToSeeHere from "./NothingToSeeHere"


type Props = {
    globalNotifs: { _id?: string, message: string, title: string, createdAt: string, createdBy: string, beenSent: boolean }[]
}

export const GlobalNotifications = ({ globalNotifs } : Props) => {

    const [notifs, setNotifs] = useState(globalNotifs)

    useEffect(() => {
        setNotifs(globalNotifs)
      }, [globalNotifs])

  return (
    <Box>
        <ModalCreateGlobalNotif />

        {notifs.length === 0 && <NothingToSeeHere />}
        {notifs.length > 0 &&
            notifs
                .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
                .map((x) => 
                    <GlobalNotifItem 
                        key={x._id} 
                        title={x.title || ""}
                        message={x.message || ""}
                        createdAt={new Date(x.createdAt)}
                        beenSent={x.beenSent}
                        showButtons
                        notifID={x._id!}
                    />
        )}
    </Box>
  );
};