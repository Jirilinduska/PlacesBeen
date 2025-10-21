import { TaskPriority } from "@/interfaces/interfaces"
import { Chip } from "@mui/material"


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

    return <Chip label={handleText()} sx={{ bgcolor: handleColor(), fontWeight: 600 }} />
};