"use client"

import { IPost } from "@/interfaces/interfaces"
import { Box, CircularProgress, TextField, Typography } from "@mui/material"
import debounce from "lodash.debounce"
import { useCallback, useEffect, useState } from "react"
import { PostItem } from "./PostItem"
import { StatsItem } from "./StatsItem"
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import { useRouter, useSearchParams } from "next/navigation"

type Props = {
    postsCount: number
    postsBeen: number
    postsWantVisit: number
}

export const PostInfo = ({ postsCount, postsBeen, postsWantVisit } : Props) => {

    const searchParams = useSearchParams()
    const router = useRouter()

    const [results, setResults] = useState<IPost[]>([])
    const [loading, setLoading] = useState(false)
    const [searchValueLocation, setSearchValueLocation] = useState("")
    const [searchValuePostID, setSearchValuePostID] = useState(searchParams.get("postId") || "")
    const [searchValueUserID, setSearchValueUserID] = useState("")

    const fetchLocation = async (search: string) => {
        if (!search) return
        setLoading(true )
        try {
          const res = await fetch(`/api/search?type=location&query=${search}`)
          const data = await res.json()
          setResults(data)
        } catch (err) {
          console.error(err)
        } finally {
            setLoading(false)
        }
    }
    const debouncedFetchLocation = useCallback(debounce(fetchLocation, 500), [])

    const fetchPostID = async (search: string) => {
        if (!search) return
        setLoading(true )
        try {
          const res = await fetch(`/api/search?type=postId&query=${search}`)
          const data = await res.json()
          setResults(data)
        } catch (err) {
          console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const fetchUserID = async (search: string) => {
        if (!search) return
        setLoading(true )
        try {
          const res = await fetch(`/api/search?type=userId&query=${search}`)
          const data = await res.json()
          setResults(data)
        } catch (err) {
          console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (searchValuePostID) fetchPostID(searchValuePostID)
      }, [])

  return (
    <Box>
        <Box display="flex" alignItems="center" justifyContent={{ xs: "center", md: "start" }} gap={2} flexWrap="wrap" my={4}>
            <StatsItem
                color="orange"
                icon={<DynamicFeedIcon />}
                mainTitle={postsCount.toString()}
                subTitle="Posts"
            />
            <StatsItem
                color="green"
                imgUrl="/images/red_pin.png"
                mainTitle={postsBeen.toString()}
                subTitle="Visited places"
            />
            <StatsItem
                color="red"
                imgUrl="/images/black_pin.png"
                mainTitle={postsWantVisit.toString()}
                subTitle="Places to visit"
            />
        </Box>
        
        <Box px={2} py={4} display="flex" alignItems="center" justifyContent="space-between" gap={2} position="sticky" top={70} bgcolor="white">
            <TextField
                label="Location"
                onChange={(e) => {
                    setSearchValueLocation(e.target.value)
                    debouncedFetchLocation(searchValueLocation)
                }}
                value={searchValueLocation}
                size="small"
                fullWidth
            />

            <TextField
                label="Post ID"
                onChange={(e) => {
                    const value = e.target.value
                    setSearchValuePostID(value)
                    const params = new URLSearchParams(searchParams)
                    if (value) {
                        params.set("postId", value)
                    } else {
                        params.delete("postId")
                    }
                    router.replace(`?${params.toString()}`)
                    fetchPostID(value)
                }}
                value={searchValuePostID}
                size="small"
                fullWidth
            />

            <TextField
                label="User ID"
                onChange={(e) => {
                    setSearchValueUserID(e.target.value)
                    fetchUserID(e.target.value)
                }}
                value={searchValueUserID}
                size="small"
                fullWidth
            />
        </Box>

        <Box>
            {loading && <CircularProgress sx={{ mt: 2 }} />}
            {results.length === 0 
                ? <Typography textAlign="center" fontWeight={600}>No posts found</Typography>
                : (<Box>
                    {results.map(x => (
                        <PostItem key={x._id} data={x} isAdminPreview />
                    ))}
                </Box>)
            }
        </Box>
    </Box>
  );
}