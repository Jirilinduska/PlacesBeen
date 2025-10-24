import { IGlobalNotification } from "@/interfaces/interfaces"
import { Schema, model, models } from "mongoose"

const GlobalNotificationSchema = new Schema<IGlobalNotification>({
    title:  { type: String, required: true },
    message: { type: String, required: true },
    createdBy: { type: String, required: true },
    beenSent: { type: Boolean, required: true },
    createdAt: { type: Date, default: Date.now }
})

export const GlobalNotification = models.GlobalNotification || model<IGlobalNotification>("GlobalNotification", GlobalNotificationSchema)
