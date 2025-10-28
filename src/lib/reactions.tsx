import {
  REACTION_BIKES,
  REACTION_HEARTS,
  REACTION_MOUNTAINS,
  REACTION_TREES,
  REACTION_WATER,
} from "@/constants/constants";

import FavoriteIcon from "@mui/icons-material/Favorite";
import ForestIcon from "@mui/icons-material/Forest";
import LandscapeIcon from "@mui/icons-material/Landscape";
import KayakingIcon from "@mui/icons-material/Kayaking";
import DirectionsBikeIcon from "@mui/icons-material/DirectionsBike";

export const getReactionIcon = (reactionType: string, fontSize: number) => {
  if (reactionType === REACTION_BIKES) return <DirectionsBikeIcon sx={{ fontSize: fontSize }} className="text-orange-500"/>;
  if (reactionType === REACTION_HEARTS) return <FavoriteIcon sx={{ fontSize: fontSize }} className="text-red-500"/>;
  if (reactionType === REACTION_MOUNTAINS) return <LandscapeIcon sx={{ fontSize: fontSize }} className="text-gray-300"/>;
  if (reactionType === REACTION_TREES) return <ForestIcon sx={{ fontSize: fontSize }} className="text-green-800"/>;
  if (reactionType === REACTION_WATER) return <KayakingIcon sx={{ fontSize: fontSize }} className="text-blue-400"/>;
  return null;
};
