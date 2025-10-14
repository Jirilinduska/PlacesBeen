import { Box } from "@mui/material"
import { StatsItem } from "./StatsItem"
import ImageIcon from '@mui/icons-material/Image';
import StorageIcon from '@mui/icons-material/Storage';
import SdStorageIcon from '@mui/icons-material/SdStorage';
import PieChartIcon from '@mui/icons-material/PieChart';

type Props = {
    imagesCount: number
    usedGB: string
    limitGB: string
    percentUsed: string
}

export const AppDashboardStatsCloudinary = ({ imagesCount, usedGB, limitGB, percentUsed } : Props) => {
  return (
    <Box display="flex" alignItems="center" justifyContent={{ xs: "center", md: "start" }} gap={2} flexWrap="wrap">
        <StatsItem
          color="cloudinary"
          icon={<ImageIcon />}
          mainTitle={imagesCount.toString()}
          subTitle="Images uploaded"
        />

        <StatsItem
          color="cloudinary"
          icon={<StorageIcon />}
          mainTitle={`${limitGB} GB`}
          subTitle="Limit"
        />

        <StatsItem
          color="cloudinary"
          icon={<SdStorageIcon />}
          mainTitle={`${usedGB} GB`}
          subTitle="Used"
        />

        <StatsItem
          color="cloudinary"
          icon={<PieChartIcon />}
          mainTitle={`${percentUsed} %`}
          subTitle="Used"
        />
  </Box>
  );
};