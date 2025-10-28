
import { IAchievement } from "@/interfaces/interfaces"
import { Schema, model, models } from "mongoose"


const AchievementSchema = new Schema<IAchievement>({
    code: { type: String, unique: true },
    title: String,
    description: String,
    completedBy: [String]
})

export const Achievement = models.Achievement || model<IAchievement>("Achievement", AchievementSchema)