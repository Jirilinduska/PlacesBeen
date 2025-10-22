import { getNotifications } from "@/app/actions"
import { INotificationWithUserData } from "@/interfaces/interfaces"
import { useEffect, useState } from "react"

export const useNotifications = () => {

    const [notifs, setNotifs] = useState<INotificationWithUserData[]>([])
    const [unseenCount, setUnseenCount] = useState<number>(0)
    const [loading, setLoading] = useState(false)

    const getMoreNotifs = async () => {
        setLoading(true)
        const result = await getNotifications(15, notifs.length)
        if (result.success) {
            setNotifs((prev) => [...prev, ...result.notifications])
            setUnseenCount(result.unseen)
        }
        setLoading(false)
    }

    useEffect(() => {
        let isMounted = true

        const fetchNotifications = async () => {
        const result = await getNotifications(15, 0)
        if (!isMounted) return
        if (result.success) {
            setNotifs(result.notifications)
            setUnseenCount(result.unseen)
        }
        }

        fetchNotifications()
        const interval = setInterval(fetchNotifications, 60000)

        return () => {
        isMounted = false
        clearInterval(interval)
        }
    }, [])

    return { notifs, unseenCount, getMoreNotifs, loading }
}