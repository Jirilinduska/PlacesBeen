"use client";

import { useCreatePost } from "@/context/useCreatePostContext"
import { SearchInput } from "./SearchInput"
import { useState } from "react"
import { SelectTripDate } from "./SelectTripDate"
import { Box, Chip, Typography } from "@mui/material"
import { useIsMobile } from "@/hooks/useIsMobile"
import dynamic from "next/dynamic"
import { AppMapProps } from "./AppMap"
import { CreatePostErrMsg } from "./CreatePostErrMsg"
const AppMap = dynamic<AppMapProps>(
    () => import("./AppMap").then((mod) => mod.AppMap),
    { ssr: false }
)

export const CreatePostPlaceInfo = () => {

    const isMobile = useIsMobile()
    const { step, handleSetCoords, state, setState, newPlaceData, tripDate, setTripDate, errs, updateData, setPlaceNameSet } = useCreatePost()
    const [searchInputValue, setSearchInputValue] = useState(newPlaceData.placeName)

    const setPlaceName = (value: string) => {
        setSearchInputValue(value)
        updateData("placeName", value)
    }


    if(step !== "place_info") return null

  return (
    <>

        <CreatePostErrMsg errMsg={errs.placeName ? "Please enter place name" : ""} />

        <Typography mb={1} fontWeight={600}>
            {newPlaceData.beenThere
                ? "Search the place you visited"
                : "Search the place you want vitis"
            }
        </Typography>

        <Box width={{ xs: 330, sm: 600 }}>
            <SearchInput
                value={searchInputValue}
                setInputValue={setSearchInputValue}
                setState={setState}
                state={state}
                handleSetCoords={handleSetCoords}
                autofocus
                setPlaceName={setPlaceName}
                setIsPlaceNameSet={setPlaceNameSet}
            />
        </Box>

        {/* <Box width={{ xs: 330, sm: 600 }} my={4}> */}
        <Box width={{ xs: "100%", sm: 600 }} my={4}>
            <AppMap
                center={[newPlaceData.lat, newPlaceData.lon]}
                zoom={6}
                pins={[[newPlaceData.lat, newPlaceData.lon]]}
                height={isMobile ? "200px" : "300px"}
            />
        </Box>

        {newPlaceData.beenThere && 
            <>
                <Chip variant="filled" color="info" label="Select date of your trip" sx={{ fontWeight: 600, fontSize: 14, p: 1, mb: 2 }}></Chip>
                <SelectTripDate setTripDate={setTripDate} tripDate={tripDate} />
            </>
        }
    </>
  );
};  