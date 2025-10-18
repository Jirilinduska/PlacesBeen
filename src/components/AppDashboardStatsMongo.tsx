import { Box } from "@mui/material"
import { StatsItem } from "./StatsItem"
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import StorageIcon from '@mui/icons-material/Storage';
import FolderIcon from '@mui/icons-material/Folder';
import ArticleIcon from '@mui/icons-material/Article';

type Props = {
    collectionsCount: number,
    documentsCount: number,
    percentUsed: string,
    dbStatus: boolean
}

export const AppDashboardStatsMongo = ({ collectionsCount, dbStatus, documentsCount, percentUsed } : Props) => {
  return (
    <Box display="flex" alignItems="center" justifyContent={{ xs: "center", md: "start" }} gap={2} flexWrap="wrap">
        <StatsItem
            color={dbStatus ? "mongoDB" : "red"}
            icon={dbStatus ? <CheckCircleIcon /> : <WarningIcon />}
            mainTitle={dbStatus ? "OK" : "Error"}
            subTitle="Database"
            highlighted={!dbStatus}
        />

        <StatsItem
            color="mongoDB"
            icon={<StorageIcon />}
            mainTitle={`${percentUsed} %`}
            subTitle="Space used"
        />

        <StatsItem
            color="mongoDB"
            icon={<FolderIcon />}
            mainTitle={collectionsCount.toString()}
            subTitle="Collections"
        />

        <StatsItem
            color="mongoDB"
            icon={<ArticleIcon />}
            mainTitle={documentsCount.toString()}
            subTitle="Documents"
        />
  </Box>
  );
};