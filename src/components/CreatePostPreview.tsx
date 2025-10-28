"use client";

import { useCreatePost } from "@/context/useCreatePostContext"
import { Post } from "./Post"
import { useUser } from "@clerk/nextjs"
import { useEffect, useState } from "react"

export const CreatePostPreview = () => {

    const { user } = useUser()
    const { step, newPlaceData, tripDate } = useCreatePost()
    const [userID, setUserID] = useState("")

    useEffect(() => {
        if(!user) return
        setUserID(user.id)
    }, [user])

    if(step !== "preview") return null
    if(!user) return null

    console.log("DATA:", newPlaceData)

    const postData = {
        _id: "abc",
        createdAt: new Date(),
        tripDate: tripDate ? tripDate.toDate() : new Date(),
        userID: userID,
        isReported: false,
        placeTitle: newPlaceData.placeTitle,
        placeName: newPlaceData.placeName,
        lat: newPlaceData.lat,
        lon: newPlaceData.lon,
        note: newPlaceData.note,
        images: newPlaceData.images,
        beenThere: newPlaceData.beenThere,
        country_code: newPlaceData.country_code,
        municipality: newPlaceData.municipality,
        county: newPlaceData.county,
        isPublic: newPlaceData.isPublic,
        savedBy: ["1", "2", "3"],
        taggedUsers: newPlaceData.taggedUsers

      };
      

  return (
       <Post data={postData} isPreview />
  );
};