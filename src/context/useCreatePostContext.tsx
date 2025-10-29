"use client"

import { CreatePostErrs, CreatePostStepsType, FormState, INewPlaceData } from "@/interfaces/interfaces"
import dayjs, { Dayjs } from "dayjs"
import { useRouter } from "next/navigation"
import React, { createContext, useContext, useState } from "react"

type CreatePostContextType = {
    loading: boolean
    open: boolean
    toggleOpen: () => void
    step: CreatePostStepsType 
    beenThereClick: boolean
    handleBeenThereClick: () => void
    newPlaceData: INewPlaceData
    updateData: (key: keyof INewPlaceData, newValue: INewPlaceData[typeof key]) => void
    incStep: () => void
    decStep: () => void
    handleSetCoords: (lat: string, lon: string, name: string, countryCode: string, municipality: string, county: string) => void
    state: FormState
    setState: React.Dispatch<React.SetStateAction<FormState>>
    tripDate: Dayjs | null
    setTripDate: React.Dispatch<React.SetStateAction<Dayjs | null>>
    setNewPlaceData: React.Dispatch<React.SetStateAction<INewPlaceData>>
    errs: CreatePostErrs
    toggleErrs: (key: keyof CreatePostErrs, newValue: CreatePostErrs[typeof key]) => void
    isIncButtonDisabled: () => boolean
    handleSubmit: () => Promise<void>
    setStep: React.Dispatch<React.SetStateAction<CreatePostStepsType>>
    placeNameSet: boolean
    setPlaceNameSet: React.Dispatch<React.SetStateAction<boolean>>
    tagUser: (userID: string) => void   
    untagUser: (userID: string) => void   
}

const CreatePostContext = createContext<CreatePostContextType | null>(null)

export const CreatePostProvider = ({ children }: { children: React.ReactNode }) => {

    const router = useRouter()

    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)
    const [step, setStep] = useState<CreatePostStepsType>("trip_type")
    const [beenThereClick, setBeentThereClick] = useState(false)
    const [placeNameSet, setPlaceNameSet] = useState(false)

    const [state, setState] = useState<FormState>({
        loading: false,
        error: "",
        errorMsg: ""
    })


    const [errs, setErrs] = useState<CreatePostErrs>({
        beenThere: false,
        placeName: false,
        images: false
    })

    const toggleErrs = (key: keyof CreatePostErrs, newValue: CreatePostErrs[typeof key]) => {
        setErrs((prev) => ({...prev, [key]: newValue }))
    }

    const [tripDate, setTripDate] = useState<Dayjs | null>(dayjs())
    const [newPlaceData, setNewPlaceData] = useState<INewPlaceData>({
        placeTitle: "",
        placeName: "",
        lat: 50.0755,
        lon: 14.4378,
        note: "",
        images: [],
        beenThere: true,
        country_code: "",
        county: "",
        municipality: "",
        isPublic: true,
        taggedUsers: []
    })

    const updateData = (key: keyof INewPlaceData, newValue: INewPlaceData[typeof key]) => {
        setNewPlaceData((prev) => ({
          ...prev,
          [key]: newValue,
        }))
    }

    const handleBeenThereClick = () => setBeentThereClick(true)

    const toggleOpen = () => setOpen(prev => !prev)

    const incStep = () => {
        if(step === "trip_type") {
            if(!beenThereClick) {
                toggleErrs("beenThere", true)
                return
            }
            setStep("place_info") 
        }
        if(step === "place_info") {
            if(!newPlaceData.beenThere) {
                setStep("preview") 
                return 
            }
            if(!newPlaceData.placeName || !newPlaceData.placeName.trim() || !placeNameSet){
                toggleErrs("placeName", true)
                setState((prev) => ({...prev, error: "placeName", errorMsg: "Please enter place name" }))
                return
            } else {
                setStep("upload_images")   
            }
        }
        if(step === "upload_images") {
            if(newPlaceData.images.length === 0) {
                toggleErrs("images", true)
                return
            }
            setStep("add_note") 
        }
        if(step === "add_note") setStep("preview") 
    }

    const decStep = () => {
        if(step === "place_info") setStep("trip_type")
        if(step === "upload_images") setStep("place_info")
        if(step === "add_note") setStep("upload_images")
        if(step === "preview") {
            if(!newPlaceData.beenThere) {
                setStep("place_info")
            } else {
                setStep("add_note")
            }
        }
    }

    const isIncButtonDisabled = () => {
        if(step === "trip_type") {
            if(!beenThereClick) return true
        }
        if(step === "place_info") {
            if(!newPlaceData.placeName || !newPlaceData.placeName.trim() || !placeNameSet) return true
        }
        if(step === "upload_images") {
            if(newPlaceData.images.length === 0) return true
        }
        return false
    }

    const handleSetCoords = (lat: string, lon: string, name: string, countryCode: string, municipality: string, county: string) => {
        setNewPlaceData((prev) => (
            {   ...prev, 
                lat: Number(lat),
                lon: Number(lon),
                placeName: name,
                country_code: countryCode,
                municipality,
                county
        }))
    }

    const tagUser = (userID: string) => {
        setNewPlaceData((prev) => ({...prev, taggedUsers: [...prev.taggedUsers, userID]}))
    }

    const untagUser = (userID: string) => {
        const newArr = newPlaceData.taggedUsers.filter(x => x !== userID)
        setNewPlaceData((prev) => ({...prev, taggedUsers: newArr}))
    }


    const handleSubmit = async() => {
        setLoading(true)
        try {
            const payload = {
                ...newPlaceData,
                tripDate: tripDate ? tripDate.toDate() : new Date()
            }
            
            const res = await fetch("/api/posts", {
                method: "Post",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            })

            if(res.ok) {
                const data = await res.json()
                if(newPlaceData.beenThere) {
                    router.push(`/post/${data.postID}`)
                }
                setOpen(false)
                setStep("trip_type")
                setNewPlaceData({
                    placeTitle: "",
                    placeName: "",
                    lat: 0,
                    lon: 0,
                    note: "",
                    images: [],
                    beenThere: true,
                    country_code: "",
                    county: "",
                    municipality: "",
                    isPublic: true,
                    taggedUsers: []
                })
                setTripDate(dayjs())
            }

            if(!res.ok) {
                // TODO error!
            }
        } catch (error) {
            console.error(error)
            setState(prev => ({ ...prev, errorMsg: "Error saving post" }))
        } finally {
            setLoading(false)
        }
    }

  return (
    <CreatePostContext.Provider value={{ 
        loading, 
        open, 
        toggleOpen, 
        step, 
        beenThereClick,  
        newPlaceData,
        updateData,
        decStep,
        incStep,
        handleBeenThereClick,
        handleSetCoords,
        setState,
        state,
        tripDate,
        setTripDate,
        setNewPlaceData,
        errs,
        toggleErrs,
        isIncButtonDisabled,
        handleSubmit,
        setStep,
        placeNameSet,
        setPlaceNameSet,
        tagUser,
        untagUser
    }}>
      {children}
    </CreatePostContext.Provider>
  )
}

export const useCreatePost = () => {
  const context = useContext(CreatePostContext)
  if (!context) throw new Error("userCreatePostContext must be used inside CreatePostProvider")
  return context
}
