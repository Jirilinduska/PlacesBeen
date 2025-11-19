import { Badge } from "@mui/material"

type Props = {
    children: React.ReactNode
    count?: number
    variant: "dot" | "standard"
}

export const CustomBadge = ({ children, count, variant } : Props) => {
  return (
    <Badge
        badgeContent={count && count > 0 ? count : null}
        color="warning"
        variant={variant}
        
        overlap="circular"
        max={99}
        sx={{
        "& .MuiBadge-badge": {
            fontSize: "0.55rem",
            height: "14px",
            minWidth: "14px",
            padding: "0 3px",
        },
        }}
    >
        {children}
    </Badge>
  );
};