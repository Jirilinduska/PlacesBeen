"use client";

import { getUserFromClerk } from "@/app/actions"
import { Skeleton } from "@mui/material"
import Link from "next/link"
import { useEffect, useState } from "react"

export const TaggedUser = ({ userID } : { userID: string }) => {

    const [loading, setLoading] = useState(false)
    const [username, setUsername] = useState("")

    useEffect(() => {  
        if(!userID) return
        const fetchUser = async() => {
            setLoading(true)
            const result = await getUserFromClerk(userID)
            if(result.success) {
                setUsername(result.username)
            }
            setLoading(false)
        }
        fetchUser()
    }, [])

    if(loading) {
        return <Skeleton variant="text" width={100}></Skeleton>
    }

  return <Link target="_blank" className="underline font-bold text-xs text-blue-500" href={`/profile/${userID}`}>@{username}</Link>
};