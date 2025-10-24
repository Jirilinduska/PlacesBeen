import { GlobalNotifItem } from "@/components/GlobalNotifItem"
import { INotification } from "@/interfaces/interfaces"
import { Notification } from "@/models/Notification"
import { Box } from "@mui/material"
import { notFound } from "next/navigation"

type Props = {
    params: Promise<{ notifID: string }>
}

export default async function NotifIDPage({ params } : Props) {

    const { notifID } = await params
    const notif = await Notification.findById(notifID).lean<INotification>()

    if(!notif || notif.notifType !== "global") {
        return notFound()
    }

  return (
    <Box minHeight="100vh" bgcolor="white" py={10} display="flex" alignItems="center" justifyContent="center" color="black">
      <Box mx="auto" width={{ xs: "95%", md: "60%" }}>
        <GlobalNotifItem
          message={notif.globalMessage || ""}
          title={notif.globalTitle || ""}
          createdAt={notif.createdAt}
          notifID={notif._id ? notif._id.toString() : ""}
        />
      </Box>
    </Box>
  );
}