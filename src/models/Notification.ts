import { INotification } from "@/interfaces/interfaces"
import { Schema, model, models } from "mongoose"

const NotificationSchema = new Schema<INotification>({
    seen: { type: Boolean, default: false },
    userIDFrom: { type: String, default: "" },
    userIDTo: { type: String, required: true },
    isAppNotification: { type: Boolean, default: false },
    notifType: { 
        type: String, 
        enum: ["post_reaction", "post_deleted", "new_achievement", "global", "tagged_in_post"], 
        required: true 
    },
    postID: { type: String, default: "" },
    isGlobal: { type: Boolean, default: false },
    globalMessage: { type: String, default: "" },
    globalTitle: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now },
    achievementID: { type: String, default: "" },
    reactionType: { type: String, default: "" },

})

export const Notification = models.Notification || model<INotification>("Notification", NotificationSchema)
