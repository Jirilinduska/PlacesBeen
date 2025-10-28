import { IUserMongo } from "@/interfaces/interfaces"
import { Schema, model, models } from "mongoose"


const UserMongoSchema = new Schema<IUserMongo>({
    profileBgImg: { type: String, default: "" },
    userIDClerk: { type: String, required: true },
    geogeoapifyPlaceIDs: { type: [String], default: [] },
    achievements: {
      type: [
        {
          code: { type: String, required: true },
          completed: { type: Boolean, default: false },
          achievedAt: { type: Date },
          animationShown: { type: Boolean, default: false },
        }
      ],
      default: []
    }
  })

export const UserMongo = models.UserMongo || model<IUserMongo>("UserMongo", UserMongoSchema)