import { AchievementID } from "@/interfaces/interfaces";

type AchievementsIconsType = { code: AchievementID; icon: string }[];

export const achievementIcons: AchievementsIconsType = [
  { code: "complete_profile", icon: "👤" },
  { code: "first_post", icon: "📸" },
  { code: "visited_10", icon: "🌍" },
];
