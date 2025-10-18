"use client";

import { Autocomplete, Box, TextField } from "@mui/material";
import { useState } from "react";

type Category = { code: string; label: string; emoji: string };

const categories: Category[] = [ 
    { code: "tourism.sights.castle", emoji: "🏰", label: "Castle" },
    { code: "tourism.sights.tower", emoji: "🗼", label: "Tower" },
    { code: "tourism.sights.ruines", emoji: "🪨", label: "Ruins" },
    { code: "building.historic", emoji: "TODO XD", label: "Historic building" },
    { code: "tourism.attraction.viewpoint", emoji: "👀", label: "Viewpoint" },

    { code: "airport", emoji: "👀", label: "airport" },
    { code: "man_made", emoji: "👀", label: "man_made" },
    { code: "natural", emoji: "👀", label: "natural" },

    { code: "tourism", emoji: "👀", label: "tourism" },


]

type Props = {
  onSelect: (categoryCode: string) => void;
  loading?: boolean
}

export const BrowseCategorySelect = ({ onSelect, loading }: Props) => {

    const [value, setValue] = useState<Category | null>(null)

  return (
    <Box sx={{ width: 300, mx: "auto", my: 2 }}>
      <Autocomplete
        options={categories}
        disabled={loading}
        autoHighlight
        getOptionLabel={(option) => option.label}
        value={value}
        onChange={(_, newValue) => {
          setValue(newValue)
          onSelect(newValue ? newValue.code : "")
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
              <span>{option.emoji}</span>
              {option.label}
            </Box>
          );
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Select category"
            placeholder="Type to search..."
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
