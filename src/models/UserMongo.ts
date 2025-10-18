import { IUserMongo } from "@/interfaces/interfaces"
import { Schema, model, models } from "mongoose"


const UserMongoSchema = new Schema<IUserMongo>({
    profileBgImg: { type: String, default: "" },
    userIDClerk: { type: String, required: true },
    isBanned: { type: Boolean, default: false }, // TODO vymazat :)
    geogeoapifyPlaceIDs: { type: [String], default: [] }
})

export const UserMongo = models.UserMongo || model<IUserMongo>("UserMongo", UserMongoSchema)