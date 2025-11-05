"use client";

import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet"
import L, { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import { IPinsWithPopup, MapIDType } from "@/interfaces/interfaces"
import { Box, IconButton, Tooltip } from "@mui/material"
import { useEffect, useState } from "react"
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { useUser } from "@clerk/nextjs"
import MapIcon from '@mui/icons-material/Map';
import { MapPlacePopup } from "./MapPlacePopup"

const adjustDuplicatePins = (pins: IPinsWithPopup[] | undefined) => {
  if (!pins) return []
  const result: IPinsWithPopup[] = []
  const gridOffset = 0.00036 // 40 metrů offset
  pins.forEach((p, index) => {
    const angle = (index * 45) % 360
    const offsetLat = gridOffset * Math.cos((angle * Math.PI) / 180)
    const offsetLon = gridOffset * Math.sin((angle * Math.PI) / 180)
    result.push({
      ...p,
      lat: Number((p.lat + offsetLat).toFixed(6)),
      lon: Number((p.lon + offsetLon).toFixed(6)),
    })
  })
  return result
}


interface IconDefaultWithGetIconUrl extends L.Icon.Default {
  _getIconUrl?: () => string;
}

const DefaultIcon: typeof L.Icon.Default = L.Icon.Default;
delete (DefaultIcon.prototype as IconDefaultWithGetIconUrl)._getIconUrl;
DefaultIcon.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
L.Icon.Default = DefaultIcon;

const iconBeedThere = new L.Icon({
  iconUrl: '/images/red_pin.png',
  iconSize: [60, 60],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
})

const iconWantVisit = new L.Icon({
  iconUrl: '/images/black_pin.png',
  iconSize: [60, 60],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40],
})

export type AppMapProps = {
  center: LatLngExpression
  height: string
  zoom: number
  pins?: [number, number][]
  pinsWithPopup?: IPinsWithPopup[]
  showSettingsButton?: boolean
}

const MapTileLayer = (mapType: MapIDType) => {
  let url = ""
  let attribution = ""

  if (mapType === "default") {
    url = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    attribution = '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
  }

  if (mapType === "lightmode") {
    url = "https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
    attribution = '&copy; <a href="https://www.openstreetmap.org/">OSM</a> & <a href="https://www.hotosm.org/">HOT</a>'
  }

  if (mapType === "darkmode") {
    url = "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    attribution = '&copy; <a href="https://carto.com/">CARTO</a>'
  }

  if (mapType === "minimalistic") {
    url = "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
    attribution = '&copy; <a href="https://carto.com/">CARTO</a>'
  }

  if (mapType === "satelite") {
    url = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
    attribution = '&copy; <a href="https://www.esri.com/">Esri</a> & partners'
  }

  return <TileLayer url={url} attribution={attribution} />
}


const MapController = ({ center, zoom }: { center: LatLngExpression; zoom: number }) => {
  const map = useMap()
  useEffect(() => {
    map.flyTo(center, zoom)
  }, [center, zoom, map])
  return null
}

export const AppMap = ({ center, height, zoom, pins, pinsWithPopup, showSettingsButton }: AppMapProps) => {

  const { user } = useUser()
  const [mapStyle, setMapStyle] = useState<MapIDType | "">("")

  useEffect(() => {
    if(!user) return
    setMapStyle((user.publicMetadata.mapID as MapIDType) || "default")
  }, [user])

  const adjustted = adjustDuplicatePins(pinsWithPopup)

  if(mapStyle) return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height: height, width: "100%" }}
    >
      <MapController center={center} zoom={zoom} />

      {MapTileLayer(mapStyle)}

      {showSettingsButton && user && (
        <Box
          sx={{
            position: "absolute",
            top: 16,
            right: 16,
            zIndex: 1000,
          }}
        >
          <Tooltip title="Change map" placement="top-end">
            <IconButton
              href={`/profile/${user.id}/settings/maps`}
              target="_blank"
              sx={{
                backgroundColor: "white",
                boxShadow: 2,
                "&:hover": {
                  backgroundColor: "#f5f5f5",
                },
              }}
            >
              <MapIcon />
            </IconButton>
          </Tooltip>
        </Box>
      )}

      {pins && pins.map(([lat, lon], i) => (
        <Marker key={i} position={[lat, lon]} icon={iconBeedThere}></Marker>
      ))}

      {adjustted && adjustted.map((x, i) => (
        <Marker
        key={`${x._id}_${i}`}
          position={[x.lat, x.lon]}
          icon={x.beenThere ? iconBeedThere : iconWantVisit}
        >
          <Popup maxWidth={250} minWidth={250}>
            <MapPlacePopup 
              beenThere={x.beenThere} 
              placeName={x.placeName}
              imageUrl={x.beenThere ? x.images[0] : null}
              tripDate={x.tripDate}
              postID={x._id}
            />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};
