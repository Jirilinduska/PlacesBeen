import { Box, IconButton, Tooltip, Typography } from "@mui/material"
import { ButtonOpenInNewTab } from "./ButtonOpenInNewTab"
import MapIcon from '@mui/icons-material/Map';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { DashboardValues } from "@/interfaces/interfaces"
import { EllipsisText } from "./EllipsisText"

type Props = {
    title: string
    amount?: number
    pinColor: "red" | "black"
    href: string
    openButtonTitle?: string
    onTitleClick?:() => void
    wantClick?: boolean
    handleSelected?: (itemID: string) => void
    selected?: string
    itemID?: string
    handleResetFilter?: (stateValue: DashboardValues) => void
    stateValue?: DashboardValues
}

export const DashboardItem = ({ 
  title, 
  amount,
  pinColor, 
  href, 
  openButtonTitle, 
  onTitleClick, 
  wantClick, 
  handleSelected, 
  selected, 
  itemID, 
  handleResetFilter,
  stateValue
}: Props) => {

  return (
    <Box display="flex" alignItems="center" justifyContent="space-between">

      <Box display="flex" alignItems="center" gap={1}>
        <Box width={20} height={20}>
          <img 
            className="w-full h-full"
            alt="pin"
            src={pinColor === "black" ? "/images/black_pin.png" : "/images/red_pin.png"}
          />
        </Box>
        <EllipsisText fontSize={16} textValue={title} maxWidth={{ xs: 140, lg: 220 }}/>

      </Box>
    
      <Box display="flex" alignItems="center" gap={1}>
        {wantClick && (
          <Box>
            <Tooltip title="Show on map">
              <IconButton 
                onClick={() => {
                  if(wantClick && onTitleClick && handleSelected && itemID) {
                    handleSelected(itemID)
                    onTitleClick()
                  }
                }}
              >
                <MapIcon fontSize="small" color={selected === itemID ? "success" : "action"} />
              </IconButton>
            </Tooltip>
            {selected === itemID &&
              <Tooltip title="Reset">
                <IconButton onClick={() => {
                    if(handleSelected && handleResetFilter && stateValue) {
                      handleSelected("")
                      handleResetFilter(stateValue)
                    }
                }}>
                  <RestartAltIcon color="error" fontSize="small" />
                </IconButton>
              </Tooltip>
            }
          </Box>
        )}
        {amount && <Typography fontSize={16}>{amount}</Typography>}
        <ButtonOpenInNewTab href={href} title={openButtonTitle} />
      </Box>
    </Box>
  )
}