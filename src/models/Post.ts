import { INewPlaceData } from "@/interfaces/interfaces"
import { Schema, model, models } from "mongoose"


interface ICreatePost extends INewPlaceData {
    tripDate: Date
    userID: string
    createdAt: Date
    isReported: boolean
    savedBy: string[]
    taggedUsers: string[]
    placeID?: string
}

const PostSchema = new Schema<ICreatePost>({
    beenThere: { type: Boolean, required: true },
    country_code: { type: String, required: true },
    images: { type: [String], default: [] },
    lat: { type: Number, required: true },
    lon: { type: Number, required: true },
    note: { type: String },
    placeName: { type: String, required: true },
    placeTitle: { type: String, default: "" },
    tripDate: { type: Date, required: true  },
    userID: { type: String, required: true },
    municipality: { type: String },
    county: { type: String },
    isPublic: { type: Boolean, required: true },
    isReported: { type: Boolean, default: false },
    savedBy: { type: [String], default: [] },
    taggedUsers: { type: [String], default: [] },
    placeID: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now }
})

export const Post = models.Post || model<ICreatePost>("Post", PostSchema)