import { StatsItem } from "@/components/StatsItem"
import { IPost } from "@/interfaces/interfaces"
import { connectDB } from "@/lib/mongo"
import { Post } from "@/models/Post"
import { auth, clerkClient } from "@clerk/nextjs/server"
import { Box, Typography } from "@mui/material"
import { notFound } from "next/navigation"
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import PushPinIcon from '@mui/icons-material/PushPin';
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { Achievement } from "@/models/Achievement"

type Props = {
    params: Promise<{ profileID: string }>
}

export default async function ProfileStatsPage({ params } : Props) {
    dayjs.extend(relativeTime)

    const { profileID } = await params
    const { userId } = await auth()

    if(!userId) return notFound() // TODO 

    if(profileID !== userId) return notFound() // TODO 

    const client = await clerkClient()
    const user = await client.users.getUser(profileID)
    if(!user) return notFound() // TODO 

    await connectDB()
    const posts = await Post.find({ userID: profileID }).lean<IPost[]>()
    const allPostsCount = posts.length
    const postsBeenCount = posts.filter(x => x.beenThere).length
    const postsWantVisitCount = posts.filter(x => !x.beenThere).length

    const achievements = await Achievement.find().lean()
    const achievementsCompletedCount = achievements.filter(a =>
      a.completedBy.includes(profileID)
    ).length

  return (
    <Box display="flex" alignItems="center" justifyContent="center" flexDirection="column" color="black" p={2}>

        <Typography variant="h6" fontWeight={600}>Profile Stats</Typography>

        <Box my={4}>

          <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
            <StatsItem 
              icon={<CalendarMonthIcon />}
              mainTitle={new Date(user.createdAt).toLocaleDateString()}
              subTitle="Joined on"
              color="blue"
            />
            <StatsItem 
              icon={<AccessTimeIcon />}
              mainTitle={`${dayjs().diff(user.createdAt, "day")} days`}
              subTitle="Member for"
              color="cyan"
            />
          </Box>

          <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
            <StatsItem 
              icon={<DynamicFeedIcon />}
              mainTitle={allPostsCount.toString()}
              subTitle="Posts"
              href={`/profile/${profileID}`}
              color="green"
            />
            <StatsItem 
              icon={<EmojiEventsIcon />}
              mainTitle={achievementsCompletedCount.toString()}
              subTitle="Achievements"
              href={`/profile/${profileID}/achievements`}
              color="lime"
            />
          </Box>

          <Box display="flex" alignItems="center" gap={{ xs: 2, sm: 4 }} mb={{ xs: 2, sm: 4 }} flexDirection={{ xs: "column", sm: "row" }}>
            <StatsItem 
              icon={<PushPinIcon />}
              mainTitle={postsBeenCount.toString()}
              subTitle="Visited places"
              href={`/profile/${profileID}/been`}
              color="orange"
            />
            <StatsItem 
              icon={<LocationPinIcon />}
              mainTitle={postsWantVisitCount.toString()}
              subTitle="Places to visit"
              href={`/profile/${profileID}/wants-visit`}
              color="pink"
            />
          </Box>
        </Box>
    </Box>
  );
}