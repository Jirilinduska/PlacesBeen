
import { Box, Chip, Slider } from "@mui/material";

const marks = [
  { value: 10, label: "10 km", apiValue: 10000 },
  { value: 25, label: "25 km", apiValue: 25000 },
  { value: 50, label: "50 km", apiValue: 50000 },
];

function valuetext(value: number) {
  return `${value} km`;
}

type Props = {
    setRadius: React.Dispatch<React.SetStateAction<number>>
    radius: number
}

export const BrowseSliderRadius = ({ setRadius, radius } : Props) => {

  const handleChange = (_: Event, newValue: number | number[]) => {
    setRadius(newValue as number);
  };

  return (
    <Box sx={{ width: 300 }}>
        <Chip label={`Radius: ${radius} km`} variant="outlined" />
        <Slider
            aria-label="Radius"
            value={radius}
            onChange={handleChange}
            getAriaValueText={valuetext}
            step={null}
            min={10}
            max={50}
            marks={marks}
            valueLabelDisplay="auto"
        />
    </Box>
  );
};
