import { BrowsePlaces } from "@/components/BrowsePlaces"
import { requireAuth } from "@/helpers/requireAuth"
import { connectDB } from "@/lib/mongo"
import { UserMongo } from "@/models/UserMongo"
import { Box } from "@mui/material"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Browse places"
}

export default async function BrowsePage() {

  const userID = await requireAuth()
  await connectDB()
  const user = await UserMongo.findOne({ userIDClerk: userID })
  const placeIDs = user.geogeoapifyPlaceIDs

  return (
    <Box bgcolor="white" minHeight="100vh" py={14} px={{ xs: 2, sm: 4, md: 16 }}>
        <BrowsePlaces userPlaceIDs={placeIDs} />
    </Box>
  );
}