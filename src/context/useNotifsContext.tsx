"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { deleteNotification, getNotifications, markNotifAsSeen } from "@/app/actions"
import { INotificationWithUserData } from "@/interfaces/interfaces"

type NotificationContextType = {
  notifs: INotificationWithUserData[]
  unseenCount: number
  refresh: () => Promise<void>
  getMore: () => Promise<void>
  deleleNotif: (notifID: string) => Promise<void>
  markAsSeen: (notifID: string) => Promise<void>
}

const REFRESH_TIMER = 60000 // 60 sec

const NotificationContext = createContext<NotificationContextType | null>(null)

export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {

  const [notifs, setNotifs] = useState<INotificationWithUserData[]>([])
  const [unseenCount, setUnseenCount] = useState(0)

  const fetchNotifications = async () => {
    const result = await getNotifications(15, 0)
    if (result.success) {
      setNotifs(result.notifications)
      setUnseenCount(result.unseen)
    }
  }

  const getMore = async () => {
    const result = await getNotifications(15, notifs.length)
    if (result.success) {
      setNotifs(prev => [...prev, ...result.notifications])
      setUnseenCount(result.unseen)
    }
  }


  const deleleNotif = async (notifID: string) => {
    const result = await deleteNotification(notifID, null)
    if (result.success) {
      const newArr = notifs.filter(x => x._id !== notifID)
      setNotifs(newArr)
      const deletedNotif = notifs.find(x => x._id === notifID)
      if (deletedNotif && !deletedNotif.seen) {
        setUnseenCount(prev => Math.max(prev - 1, 0))
      }
    }
  }

  const markAsSeen = async (notifID: string) => {
    const target = notifs.find(x => x._id === notifID)
    if (!target || target.seen) return
    setNotifs(prev =>
      prev.map(x =>
        x._id === notifID ? { ...x, seen: true } : x
      )
    )
    setUnseenCount(prev => Math.max(prev - 1, 0))
    await markNotifAsSeen(notifID)
  }

  useEffect(() => {
    fetchNotifications()
    const interval = setInterval(fetchNotifications, REFRESH_TIMER)
    return () => clearInterval(interval)
  }, [])

  return (
    <NotificationContext.Provider value={{ notifs, unseenCount, refresh: fetchNotifications, getMore, deleleNotif, markAsSeen }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotifications = () => {
  const context = useContext(NotificationContext)
  if (!context) throw new Error("useNotifications must be used inside NotificationProvider")
  return context
}
