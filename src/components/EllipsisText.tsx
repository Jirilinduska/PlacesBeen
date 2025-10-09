import { Typography, Box } from "@mui/material"

type Props = {
    textValue: string
    fontSize?: number
    fontBold?: boolean
    maxWidth?: { xs?: number | string; sm?: number | string; md?: number | string; lg?: number | string; xl?: number | string }
  }

export const EllipsisText = ({ 
    textValue, 
    fontSize, 
    fontBold,
    maxWidth = { xs: "80px", sm: "120px", md: "200px", lg: "300px" } 
}: Props) => {
  return (
    <Box
      sx={{
        maxWidth: maxWidth,
        overflow: "hidden",
      }}
    >
      <Typography
        fontSize={fontSize ?? 16}
        fontWeight={fontBold ? 600 : 500}
        sx={{
          display: "block",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {textValue}
      </Typography>
    </Box>
  )
}
