import { FormState, ISearchResultAPI } from "@/interfaces/interfaces"
import { Box, TextField } from "@mui/material"
import debounce from "lodash.debounce"
import { useCallback, useState } from "react"


const ResultItem = ({ name, handleCoords } : { name: string, handleCoords: () => void }) => {
    return <Box onClick={handleCoords} border="1px solid black" p={1} sx={{ cursor: "pointer" }} fontSize="14px">{name}</Box>
}

type Props = {
    value: string, 
    setInputValue: React.Dispatch<React.SetStateAction<string>> 
    handleSetCoords: (lat: string, lon: string, name: string, countryCode: string, municipality: string, county: string) => void
    state: FormState
    setState: React.Dispatch<React.SetStateAction<FormState>> 
    disabled?: boolean
    autofocus?: boolean
    setPlaceName?: (value: string) => void
    setIsPlaceNameSet?:  React.Dispatch<React.SetStateAction<boolean>> 
}

export const SearchInput = ({ value, setInputValue, state, setState, handleSetCoords, disabled, autofocus, setPlaceName, setIsPlaceNameSet } : Props) => {

    const [searchResults, setSearchResults] = useState<ISearchResultAPI[]>([])

    const handleCoords = (lat: string, lon: string, name: string, countryCode: string, municipality: string, county: string) => {
      handleSetCoords(lat, lon, name, countryCode, municipality, county)
      setSearchResults([])
      if(setIsPlaceNameSet) setIsPlaceNameSet(true)
    }

    const fetchPlaces = async (search: string) => {
      if (!search) return
      const trimmedSearch = search.trim()
      if (!trimmedSearch) return;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=${encodeURIComponent(trimmedSearch)}`,
            {
              headers: {
                "User-Agent": "places-been-app/1.0 (your@email.com)", // TODO 
              },
            }
          );
          const data = await res.json()
          setSearchResults(data)
        } catch (err) {
          console.error(err)
        }
    }

    const debouncedFetch = useCallback(debounce(fetchPlaces, 500), [])

  return (
    <Box>
      <TextField
        size="small"
        label="Search place"
        autoFocus={autofocus}
        error={state.error === "placeName"}
        helperText={state.error === "placeName" ? "Please enter place name" : ""}
        fullWidth
        disabled={disabled}
        value={value}
        onChange={(e) => {
            setInputValue(e.target.value)
            debouncedFetch(value)
            if(setPlaceName) setPlaceName(e.target.value)
            if(state.error === "placeName") setState(prev => ({ ...prev, error: "" }))
        }}
      />
        <ul>
            {searchResults
              .slice(0,5)
              .map((x, i) => 
                <ResultItem 
                    key={i} 
                    name={x.display_name} 
                    handleCoords={() => handleCoords(x.lat, x.lon, x.name, x.address.country_code, x.address.municipality, x.address.county)}
                />
            )}
        </ul>
    </Box>
  );
};
