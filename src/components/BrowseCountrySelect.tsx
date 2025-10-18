"use client";

import { Autocomplete, Box, TextField } from "@mui/material";
import { useState } from "react";

const countries = [ 
    { code: "CZ", label: "Czech Republic" },
    { code: "SK", label: "Slovakia" }, 
    { code: "PL", label: "Poland" },
    { code: "AT", label: "Austria" }, 
    { code: "DE", label: "Germany" }, 
]

type Props = {
  onSelect: (countryCode: string, countryName: string) => void;
  loading: boolean
  error: boolean
  hideErr: (name: "country") => void
}

const getFlagEmoji = (code: string) => {
  return code
    .toUpperCase()
    .replace(/./g, (char) =>
      String.fromCodePoint(127397 + char.charCodeAt(0))
    );
};

export const BrowseCountrySelect = ({ onSelect, loading, error, hideErr }: Props) => {

  const [value, setValue] = useState<{ code: string; label: string } | null>(null);

  return (
    <Box sx={{ width: 300, mx: "auto", my: 2 }}>
      <Autocomplete
        options={countries}
        disabled={loading}
        autoHighlight
        getOptionLabel={(option) => option.label}
        value={value}
        onChange={(_, newValue) => {
          setValue(newValue)
          hideErr("country")
          if(newValue) {
            onSelect(newValue.code, newValue.label)
          } else {
            onSelect("", "")
          }
        }}
        renderOption={(props, option) => {
          const { key, ...otherProps } = props;
          return (
            <Box
              key={key}
              component="li"
              {...otherProps}
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              <span>{getFlagEmoji(option.code)}</span>
              {option.label}
            </Box>
          );
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Select a country"
            placeholder="Type to search..."
            required
            helperText={error && "Please select a country"}
            error={error}
            disabled={loading}
            slotProps={{
                htmlInput: {
                  ...params.inputProps,
                  autoComplete: "new-password",
                },
              }}
          />
        )}
      />
    </Box>
  );
};
