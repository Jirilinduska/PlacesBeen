import { borderRadius } from "@/constants/constants"
import { TaskState as TaskStateType } from "@/interfaces/interfaces"
import { Box, Typography } from "@mui/material"


export const AdminTaskState = ({ stateValue } : { stateValue: TaskStateType }) => {

  const handleColor = () => {
    if (stateValue === "TODO") return "#64B5F6"
    if(stateValue === "IN_PROGRESS") return "#FFA000"
    if(stateValue === "DONE") return "#2E7D32"
    if(stateValue === "CANCELED") return "#D32F2F"
  }

  const handleText = () => {
    let text: string
    switch (stateValue) {
        case "TODO":
            text = "To Do"
            break;
        case "IN_PROGRESS":
            text = "In Progress"
            break;
        case "DONE":
            text = "Finished"
            break;
        case "CANCELED":
            text = "Canceled"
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