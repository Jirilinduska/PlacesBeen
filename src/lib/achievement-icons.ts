import { AchievementID } from "@/interfaces/interfaces";

type AchievementsIconsType = { code: AchievementID; icon: string }[];

export const achievementIcons: AchievementsIconsType = [
  { code: "complete_profile", icon: "👤" },
  { code: "first_post", icon: "📸" },
  { code: "visited_10", icon: "🌍" },
  { code: "want_visit_10", icon: "🗺️" },
  { code: "visited_50", icon: "✈️" },
  { code: "visited_100", icon: "🚀" },
  { code: "tag_user", icon: "🤝" },
];
