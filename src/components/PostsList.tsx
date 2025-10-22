"use client"

import { Box, CircularProgress, Typography } from "@mui/material"
import { Post as PostComponent } from "@/components/Post"
import { IPost } from "@/interfaces/interfaces"
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll"
import NoPostsFound from "./NoPostsFound"
import { usePathname } from "next/navigation"
import { PostGrid } from "./PostGrid"
import { useEffect, useState } from "react"
import { ViewMode, getViewMode } from "@/helpers/profileViewMode"

type Props = {
    initialPosts: IPost[],
    userID: string | null
    beenThere: "yes" | "no" | "both",
    isPublic: "yes" | "no" | "both",
    paddingY: number
}

export default function PostsList({ initialPosts, beenThere, isPublic, userID, paddingY } : Props) {

    const pathname = usePathname()

    const { hasMore, loaderRef, loading, posts } = useInfiniteScroll(initialPosts, userID, beenThere, isPublic)

    const isProfile = pathname.includes("profile")
    const wantsVisitPage = pathname.includes("wants-visit")
    const isVisitedPage = pathname.includes("been")
    const isFeedPage = pathname.includes("feed")
    const [viewMode, setViewMode] = useState<ViewMode>("feed")

    useEffect(() => {
      setViewMode(getViewMode())

      const updateMode = (e: CustomEvent<ViewMode>) => {
        setViewMode(e.detail)
      }

      window.addEventListener("viewModeChanged", updateMode as EventListener)
      return () => window.removeEventListener("viewModeChanged", updateMode as EventListener)
    }, [])

    if(viewMode === "grid" && !isVisitedPage && !wantsVisitPage && !isFeedPage) {
      return (
        <Box
          width="100%"
          display="grid"
          gridTemplateColumns="repeat(3, 1fr)"
          gap={{ xs: 0.25, sm: 1 }}
          py={paddingY}
        >
          {initialPosts.length === 0 && <NoPostsFound />}
    
          {initialPosts.length > 0 &&
            posts
              .filter((x => x.beenThere))
              .map((x) => (
                <PostGrid 
                  key={x._id} 
                  images={x.images} 
                  postID={x._id} 
                  placeTitle={x.placeTitle}
                  userID={x.userID}
                  countryCode={x.country_code}
                  county={x.county}
                  lat={x.lat}
                  lon={x.lon}
                  municipality={x.municipality}
                  placeName={x.placeName}
                  stars={x.stars}
                  note={x.note}
                  tripdate={x.tripDate}
                />
            ))
          }
        </Box>
      )
    }

    if (isProfile && viewMode === "grid" && !wantsVisitPage) {
      return (
        <Box
          width="100%"
          height="100%"
          py={paddingY}
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
        >
        {initialPosts.length === 0 && <NoPostsFound />}
    
        {initialPosts.length > 0 && 
            posts.map((x) => (
                <PostComponent key={x._id} data={x} />
            ))
        }
    
          {loading && <CircularProgress sx={{ mt: 2 }} />}
          <div ref={loaderRef} style={{ height: 40 }} />
    
          {!hasMore && <Typography fontWeight={600} sx={{ color: "black" }}>No more posts</Typography>}
        </Box>
      )
    }

    if (isFeedPage) {
      return (
        <Box
          width="100%"
          height="100%"
          py={paddingY}
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
        >
        {initialPosts.length === 0 && <NoPostsFound />}
    
        {initialPosts.length > 0 && 
            posts.map((x) => (
                <PostComponent key={x._id} data={x} />
            ))
        }
    
          {loading && <CircularProgress sx={{ mt: 2 }} />}
          <div ref={loaderRef} style={{ height: 40 }} />
    
          {!hasMore && <Typography fontWeight={600} sx={{ color: "black" }}>No more posts</Typography>}
        </Box>
      )
    }


  return (
    <Box
      width="100%"
      height="100%"
      py={paddingY}
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
    >
    {initialPosts.length === 0 && <NoPostsFound />}

    {initialPosts.length > 0 && 
        posts.map((x) => (
            <PostComponent key={x._id} data={x} />
        ))
    }

      {loading && <CircularProgress sx={{ mt: 2 }} />}
      <div ref={loaderRef} style={{ height: 40 }} />

      {!hasMore && <Typography fontWeight={600} sx={{ color: "black" }}>No more posts</Typography>}
    </Box>
  )
}