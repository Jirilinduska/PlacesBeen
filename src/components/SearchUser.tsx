"use client";

import { searchUsersFromClerk } from "@/app/actions"
import { borderRadius } from "@/constants/constants"
import { ISearchClerkUsers } from "@/interfaces/interfaces"
import { Box, IconButton, InputAdornment, TextField, Typography } from "@mui/material"
import { useState } from "react"
import Link from "next/link"
import { ClearIcon } from "@mui/x-date-pickers"

export const SearchUser = () => {

    const [value, setValue] = useState("")
    const [results, setResults] = useState<ISearchClerkUsers[]>([])
    const [isFocused, setIsFocused] = useState(false)

    const handleSearch = async(value: string) => {
        const result = await searchUsersFromClerk(value)
        if(result.success) {
            setResults(result.users)
        }
    }

    const handleClear = () => setValue("")
    

  return (
    <Box position="relative">
        <TextField 
            value={value}
            onChange={(e) => {
                setValue(e.target.value)
                handleSearch(e.target.value)
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => {
                setTimeout(() => setIsFocused(false), 200)
            }}
            size="small"
            sx={{ bgcolor: "gray", borderRadius: borderRadius, width: isFocused ? "200px" : "120px", transition: "width 0.5s ease-in-out" }}
            placeholder="Search user"
            slotProps={{
                input: {
                endAdornment: value && (    
                    <InputAdornment position="end">
                    <IconButton size="small" onClick={handleClear}>
                        <ClearIcon fontSize="small" />
                    </IconButton>
                    </InputAdornment>
                ),
                },
            }}
        />
        {isFocused && (
            <Box 
                position="absolute" 
                width="200px" 
                height={value.length > 0 ? "100px" : 0}
                bgcolor="black"
                top="100%"
                left={0}
                p={value.length > 0 ? 1 : 0}
            >
                {value.length > 0 && results.length === 0 && <Typography textAlign="center" fontSize={12}>No users found</Typography>}
                {results.length > 0 && (
                    results.map(x => (
                        <Box mb={2} key={x.id}>
                            <Link
                                href={`/profile/${x.id}`}
                                target="_blank"
                                className="flex items-center gap-2 bg-black hover:bg-gray-700 mb-1"
                            >
                                <img
                                    src={x.imageUrl || "./images/default_avatar.png"}
                                    alt={x.imageUrl}
                                    className="w-[30px] h-[30px] rounded-full"
                                />
                                <Typography>{x.username}</Typography>
                            </Link>
                        </Box>
                    ))
                )}
            </Box>
        )}
    </Box>
  );
};