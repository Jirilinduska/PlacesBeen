import { borderRadius } from "@/constants/constants"
import { TaskPriority } from "@/interfaces/interfaces"
import { Box, Typography } from "@mui/material"


export const AdminTaskPriority = ({ itemPriority } : { itemPriority: TaskPriority }) => {

    const handleColor = () => {
        if(itemPriority === "LOW") return "lightpink"
        if(itemPriority === "MEDIUM") return "thistle"
        if(itemPriority === "HIGH") return "#d8ffc0"
    }

    const handleText = () => {
        let text: string
        switch (itemPriority) {
            case "LOW":
                text = "Low Priority"
                break;
            case "MEDIUM":
                text = "Medium Priority"
                break;
            case "HIGH":
                text = "High Priority"
                break;
        
            default:
                text = ""
                break;
        }
        return text
    }

  return (
    <Box 
        borderRadius={borderRadius}
        bgcolor={handleColor} 
        p={1}
        width={120}
    >
        <Typography textAlign="center" fontSize={11} fontWeight={600}>
            {handleText()}
        </Typography>
    </Box>
  );
};