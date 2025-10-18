"use client";

import { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { BrowsePlaceItem } from "./BrowsePlaceItem"
import { BrowseCountrySelect } from "./BrowseCountrySelect"
import { BrowseSearchInput } from "./BrowseSearchInput"
import { BrowseSliderRadius } from "./BrowseSliderRadius"
import { useSnackbar } from "notistack"


const loadingItems = [0, 1, 2]

type Place = {
    placeID: string,
    name: string,
    country_code: string,
    lat: number,
    lon: number,
    city: string,
    website: string
    imageUrl: string | null
    historicType: string
}

export const BrowsePlaces = ({ userPlaceIDs } : { userPlaceIDs: string[] }) => {

    const { enqueueSnackbar } = useSnackbar()

    const [placeIDs, setPlaceIDs] = useState<string[]>(userPlaceIDs)
    const [isChange, setIsChange] = useState(false)
    const [radius, setRadius] = useState(25)
    const [loading, setLoading] = useState(false)
    const [places, setPlaces] = useState<Place[]>([])
    const [category, setCategory] = useState("")
    const [coords, setCoords] = useState({
        lat: 0,
        lon: 0
      })
    const [country, setCountry] = useState({
        countryCode: "",
        countryName: ""
    })

    const [err, setErr] = useState({
        country: false
    })

    const hideErr = (name: "country") => {
        setErr((prev) => ({ ...prev, [name]: false }))
    }

    const handleSelectCountry = (countryCode: string, countryName: string) => {
        setCountry({ countryCode, countryName })
        setIsChange(true)
    }
    const handleSelectCategory= (categoryCode: string) => {
        setCategory(categoryCode)
        setIsChange(true)
    }
    const handleCoords = (lat: number, lon: number) => {
        setCoords({ lat, lon })
        setIsChange(true)
    }

  const handleFetchData = async() => {

    if(!country.countryCode) {
        enqueueSnackbar("Select country", { variant: "error" })
        setErr((prev) => ({...prev, country: true }))
        return
    }

    const radiusParam = radius * 1000

    const url = (coords.lat && coords.lon)
        ? `/api/browse?country=${country.countryCode}&category=${category}&lat=${coords.lat}&lon=${coords.lon}&radius=${radiusParam}`
        : `/api/browse?country=${country.countryCode}&category=${category}`
    try {
        setLoading(true)
        const res = await fetch(url)
        const data = await res.json()
        setPlaces(Array.isArray(data) ? data : [])
    } catch (err) {
        console.log(err)
        setPlaces([])
    } finally {
        setLoading(false)
    }
  }

  return (
    <Box>

        <BrowseCountrySelect 
            onSelect={handleSelectCountry}
            loading={loading}
            error={err.country}
            hideErr={hideErr}
        />

        {country.countryCode &&
            <BrowseSearchInput
                countryCode={country.countryCode}
                onSelect={handleCoords}
                loading={loading}
            />
        }

        {(coords.lat && coords.lon && country.countryCode )&&
            <Box display="flex" justifyContent="center">
                <BrowseSliderRadius
                    radius={radius}
                    setRadius={setRadius}
                />
            </Box>
        }

        <Box display="flex" justifyContent="center" my={4}>
            <Button
                onClick={handleFetchData}
                variant="contained"
                sx={{ width: 250 }}
                loading={loading}
                disabled={!isChange}
            >
                Browse
            </Button>
        </Box>

        {loading && <Typography textAlign="center" color="black" mb={4}>Loading places...</Typography>}

        {places.length > 0 && !loading && <Typography mb={2} color="black">{places.length} Results</Typography>}

        {loading && loadingItems.map(x => 
            <BrowsePlaceItem 
                key={x}
                loading={loading}
                imageUrl={""}
                lat={0}
                lon={0}
                name={""}
                city={""}
                placeID={""}
                country_code={""}
                historicType={""}
                website={""}
                wantsVisit={false}
            />
        )}

        <Box>
            {places.map((x) => (
                <BrowsePlaceItem 
                    key={x.placeID}
                    loading={loading}
                    imageUrl={x.imageUrl}
                    lat={x.lat}
                    lon={x.lon}
                    name={x.name}
                    city={x.city}
                    placeID={x.placeID}
                    country_code={x.country_code}
                    historicType={x.historicType}
                    website={x.website}
                    wantsVisit={placeIDs.includes(x.placeID)}
                />
            ))}
        </Box>
    </Box>
  )
}
