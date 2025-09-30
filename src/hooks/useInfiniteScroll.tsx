"use client"

import { IPost } from "@/interfaces/interfaces"
import { useEffect, useRef, useState } from "react"



export const useInfiniteScroll = (
    initialPosts: IPost[],
    createdBy: string | null,
    beenThere: "yes" | "no" | "both",
    isPublic: "yes" | "no" | "both"
) => {

    const [posts, setPosts] = useState<IPost[]>(initialPosts)
    const [loading, setLoading] = useState(false)
    const [hasMore, setHasMore] = useState(true)
    const loaderRef = useRef<HTMLDivElement | null>(null)
  
    useEffect(() => {
      const observer = new IntersectionObserver(
        async (entries) => {
          if (entries[0].isIntersecting && !loading && hasMore) {
            setLoading(true)
            const res = await fetch(
              `/api/posts?
                  skip=${posts.length}
                  &limit=10
                  &createdBy=${createdBy}
                  &beenThere=${beenThere}    
                  &isPublic=${isPublic}    
              `
              )
            const newPosts: IPost[] = await res.json()
            setPosts((prev) => [...prev, ...newPosts])
            setHasMore(newPosts.length > 0)
            setLoading(false)
          }
        },
        { threshold: 1 }
      )
      if (loaderRef.current) observer.observe(loaderRef.current)
      return () => observer.disconnect()
    }, [posts, loading, hasMore])

    return { posts, loading, hasMore, loaderRef }
}