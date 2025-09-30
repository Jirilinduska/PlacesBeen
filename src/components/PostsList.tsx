"use client"

import { Box, CircularProgress, Typography } from "@mui/material"
import { Post as PostComponent } from "@/components/Post"
import { IPost } from "@/interfaces/interfaces"
import { userInfiniteScroll } from "@/hooks/useInfiniteScroll"
import NoPostsFound from "./NoPostsFound"

type Props = {
    initialPosts: IPost[],
    userID: string | null
    beenThere: "yes" | "no" | "both",
    isPublic: "yes" | "no" | "both"
}

export default function PostsList({ initialPosts, beenThere, isPublic, userID } : Props) {

    const { hasMore, loaderRef, loading, posts } = userInfiniteScroll(initialPosts, userID, beenThere, isPublic)

  return (
    <Box
      width="100%"
      height="100%"
      py={16}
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