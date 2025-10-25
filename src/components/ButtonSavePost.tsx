"use client"

import { Badge, IconButton, Tooltip } from "@mui/material"
import TurnedInIcon from "@mui/icons-material/TurnedIn"
import TurnedInNotIcon from "@mui/icons-material/TurnedInNot"
import { useEffect, useState } from "react"
import { toggleSavePostByUser } from "@/app/actions"
import { isContentMine } from "@/helpers/isContentMine"
import { useAuth } from "@clerk/nextjs"
import { CustomBadge } from "./CustomBadge"

type Props = {
  postID: string
  isSavedByMe: boolean
  postCreatedBy: string
  savedCount: number
}

export const ButtonSavePost = ({ postID, isSavedByMe, postCreatedBy, savedCount }: Props) => {
  const { userId } = useAuth()
  const [saved, setSaved] = useState(isSavedByMe)
  const [isMine, setIsMine] = useState<boolean | undefined>(false)
  const [count, setCount] = useState(savedCount)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!userId) return
    setIsMine(isContentMine(userId, postCreatedBy))
  }, [userId, postCreatedBy])

  const toggleSaved = async () => {
    if (loading) return
    setLoading(true)
    const result = await toggleSavePostByUser(postID)
    if (result.success) {
      setSaved(prev => !prev)
      setCount(prev => (saved ? prev - 1 : prev + 1))
    }
    setLoading(false)
  }


  return (
    <Tooltip title={saved ? "Remove from favorites" : "Save post"}>
      <IconButton disabled={isMine} onClick={toggleSaved} loading={loading}>
        <CustomBadge count={count} variant="standard">
          {saved ? (
              <TurnedInIcon color={isMine ? "disabled" : "info"} />
            ) : (
              <TurnedInNotIcon color={isMine ? "disabled" : "info"} />
            )}
        </CustomBadge>
      </IconButton>
    </Tooltip>
  )
}
