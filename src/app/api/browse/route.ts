import { PlaceRaw } from "@/interfaces/interfaces";
import { fetchWikipediaImageService } from "@/services/wiki";
import { NextResponse, NextRequest } from "next/server";

const API_KEY = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY

// bounding boxy států: [minLon, minLat, maxLon, maxLat]
const countryBBoxes: Record<string, [number, number, number, number]> = {
  CZ: [12.09, 48.55, 18.87, 51.06], 
  SK: [16.85, 47.73, 22.57, 49.61], 
  PL: [14.12, 49.00, 24.15, 54.84], 
  AT: [9.53, 46.37, 17.16, 49.02], 
  DE: [5.87, 47.27, 15.04, 55.06], 
};


const LIMIT = 50 

export async function GET(req: NextRequest) {

  const { searchParams } = new URL(req.url)
  const country = searchParams.get("country")
  const latParam = parseFloat(searchParams.get("lat") || "0")
  const lonParam = parseFloat(searchParams.get("lon") || "0")
  const radiusParam = parseInt(searchParams.get("radius") || "25000", 10)
  const category = searchParams.get("category") || "tourism"

  if(!country) {
    return NextResponse.json({ error: "Please select country" }, { status: 400 })
  }

  const bbox = countryBBoxes[country]
  if (!bbox) {
    return NextResponse.json({ error: "Unknown country code" }, { status: 400 })
  }

  const [minLon, minLat, maxLon, maxLat] = bbox

  let filter = `rect:${minLon},${minLat},${maxLon},${maxLat}`
  if (!isNaN(latParam) && !isNaN(lonParam) && (latParam !== 0 || lonParam !== 0)) {
    filter = `circle:${lonParam},${latParam},${radiusParam}`
  }

  const url = `https://api.geoapify.com/v2/places?categories=${category}&filter=${filter}&limit=${LIMIT}&apiKey=${API_KEY}`

  try {
    const response = await fetch(url)
    if (!response.ok) {
      const text = await response.text()
      console.error("Geoapify API error:", response.status, text)
      return NextResponse.json({ error: "Geoapify API returned error", text }, { status: response.status })
    }

    const data = await response.json()

    const result = (
      await Promise.all(
        data.features.map(async (x: PlaceRaw) => {
          const wikipedia = x.properties.wiki_and_media?.wikipedia
          const placeID = x.properties.place_id
          const name = x.properties.name
          const city = x.properties.city
          if (!wikipedia || !name || !city || !placeID) return null

          const wikiResult = await fetchWikipediaImageService(wikipedia)
          if (!wikiResult.success || !wikiResult.imageUrl) return null

          return {
            placeID: x.properties.place_id,
            name: x.properties.name,
            country_code: x.properties.country_code || "",
            lat: x.properties.lat,
            lon: x.properties.lon,
            city: x.properties.city || "",
            website: x.properties.website || "",
            imageUrl: wikiResult.imageUrl,
            historicType: x.properties.historic?.type || "",
          };
        })
      )
    ).filter(Boolean)

    return NextResponse.json(result || []);
  } catch (err) {
    console.error("Fetch error:", err);
    return NextResponse.json({ error: "Failed to fetch places" }, { status: 500 });
  }
}