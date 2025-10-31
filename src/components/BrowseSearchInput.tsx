"use client"

import { Autocomplete, Box, TextField } from "@mui/material"
import debounce from "lodash.debounce"
import { useCallback, useState } from "react"

type PlaceResult = {
  display_name: string
  lat: string
  lon: string
}

type Props = {
  countryCode: string
  onSelect: (lat: number, lon: number) => void
  loading?: boolean
}

export const BrowseSearchInput = ({ countryCode, onSelect, loading }: Props) => {

  const [searchResults, setSearchResults] = useState<PlaceResult[]>([])
  const [inputValue, setInputValue] = useState("")

  const fetchPlaces = async (search: string) => {
    if (!search) return
    const trimmedSearch = search.trim()
    if (!trimmedSearch) return;
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=${encodeURIComponent(trimmedSearch)}&countrycodes=${countryCode}`,
        {
          headers: {
            "User-Agent": "places-been-app/1.0 (your@email.com)", // TODO 
          },
        }
      )
      const data = await res.json()
      setSearchResults(data)
    } catch (err) {
      console.error(err)
    }
  }

  const debouncedFetch = useCallback(debounce(fetchPlaces, 500), [countryCode])

  return (
    <Box sx={{ width: 300, mx: "auto", my: 2 }}>
      <Autocomplete
        options={searchResults}
        disabled={loading}
        getOptionLabel={(option) => option.display_name}
        inputValue={inputValue}
        onInputChange={(_, newInputValue) => {
          setInputValue(newInputValue)
          debouncedFetch(newInputValue)
        }}
        onChange={(_, newValue) => {
          if (newValue) onSelect(parseFloat(newValue.lat), parseFloat(newValue.lon))
        }}
        renderOption={(props, option, { index }) => {
          const { key, ...otherProps } = props
          return (
            <Box
              key={`${option.lat}-${option.lon}-${index}`}
              component="li"
              {...otherProps}    
            >
              {option.display_name}
            </Box>
          );
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Search city"
            placeholder="Type to search..."
            autoComplete="off"
            disabled={loading}
          />
        )}
      />
    </Box>
  )
}
