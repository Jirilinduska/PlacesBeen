import { Types } from "mongoose";

export interface INewPlaceData {
    placeTitle: string,
    placeName: string,
    lat: number,
    lon: number,
    note: string
    images: string[]
    beenThere: boolean,
    country_code: string,
    municipality: string,
    county: string,
    isPublic: boolean
    taggedUsers: string[]
}


export interface ISearchResultAPI {
    display_name: string
    lat: string
    lon: string
    name: string
    address: {
        country_code: string
        municipality: string
        county: string
    }
}

export interface IPost extends INewPlaceData {
    tripDate: Date
    userID: string
    _id: string
    createdAt: Date
    isReported: boolean
    savedBy: string[]
    taggedUsers: string[]
    placeID?: string
}

export interface IPinsWithPopup {
    _id: string
    lat: number
    lon: number
    placeTitle: string
    placeName: string
    images: string[]
    beenThere: boolean
    tripDate: Date
}

export interface IDashboardData {
    placesBeen: number
    placesWantVisit: number
    posts: IPinsWithPopup[]
    placesBeenLastYear: number
    placesBeenThisYear: number
}


export interface IReactions {
    postID: string
    hearts: string[]
    trees: string[]
    water: string[]
    bikes: string[]
    mountains: string[]
}

export interface IUser {
    createdAt: Date | null
    username: string | null
    profileImg: string | null
}

export type ReportReason = "wrong_location" | "inappropriate_photo" | "spam" | "duplicate" | "other"

export interface INewReport {
    reportedBy: string
    postID: Types.ObjectId | string
    reason: ReportReason
    comment: string
    createdAt: Date | string
    isSolved: boolean
    solvedBy: string,
    commentSolvedBy: string
}

export interface IReport extends INewReport {
    _id: string
}

export interface IUserMongo {
    userIDClerk: string
    profileBgImg: string
    geogeoapifyPlaceIDs: string[]
    achievements: IUserAchievement[]
    lastActive: Date
}

export type ActitivyReason = 
   | "upload_post" 
   | "report_post"
   | "resolve_report"
   | "unlock_user"
   | "lock_user"
   | "sign_up"
   | "deleted_acc"

export interface IActivity {
    userID: string
    activity: ActitivyReason
    createdAt: Date
    postID?: string
    reportID?: string
    lockUserID?: string
    deletedUsername?: string
}

export interface IActivityWithID extends IActivity {
    _id: string
}

export type DashboardValues = "_stats_" | "_visited_" | "_want_visit_"

export type ResolveReport = "delete_post" | "keep_post"

export interface IAppSettings {
    maintenance: boolean
    profileBgImages: string[]
    unusedImagesLastScan: Date
}

export type ISearchClerkUsers = {
    id: string
    username: string 
    imageUrl: string
    locked: boolean
    role: IUserRoles | null
    lastActiveAt: number | null
}

export type IUserRoles = "admin" | "subadmin" | "user"

export type IClerkUser = {
    id: string
    locked: boolean
    createdAt: number
    lastSignInAt: number | null
    imageUrl: string
    username: string | null
    firstName: string | null
    role: IUserRoles | null
    lastName: string | null
    lastActiveAt: number | null
}

export interface IErrorLog {
    _id?: string
    message: string
    context: {
        route?: string
        component?: string
        action?: string
        userID?: string
        input?: { [key: string]: unknown } | string
        url?: string
    };
    env: string
    createdAt: Date
    isSolved: boolean
}

export type TaskState    = "TODO" | "IN_PROGRESS" | "DONE" | "CANCELED"
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH"

export type ISubTask = {
    _id?: string
    title: string
    done: boolean
}

export interface INewTask {
    title: string
    description?: string
    createdAt: Date
    createdBy: string
    state: TaskState
    pinned: boolean,
    priority: TaskPriority
    startedAt?: Date
    startedBy?: string
    finishedAt?: Date
    finishedBy?: string
    canceledAt?: Date
    canceledBy?: string
    subtasks: ISubTask[]
}

export interface ITask extends INewTask {
    _id: string
    
}

export type CloudinaryResource = {
    secure_url: string
    public_id: string
    bytes: number
}

export type AppDashboardData = {
    usersCount: number
    postsCount: number
    unresolvedReportsCount: number
    unsolvedErrorsCount: number
    activities: IActivityWithID[]
    cloudinaryImagesCount: number
    cloudinaryUsedGB: string
    cloudinarLimitGB: string
    cloudinaryUsedPercent: string
    mongoStatus: boolean
    mongoPercentUsed: string
    mongoCollectionsCount: number
    mongoDocumentsCount: number
}

export type PlaceRaw = {
    type: "Feature";
    geometry: {
      type: "Point";
      coordinates: [number, number]; // [lon, lat]
    };
    properties: {
      name: string;
      name_international?: {
        de?: string;
        [key: string]: string | undefined;
      };
      address_line1?: string;
      address_line2?: string;
      building?: {
        levels?: number;
        type?: string;
        flats?: number;
      };
      categories?: string[];
      city?: string;
      district?: string;
      municipality?: string;
      country?: string;
      country_code?: string;
      county?: string;
      state?: string;
      postcode?: string;
      street?: string;
      housenumber?: string;
      suburb?: string;
      lat: number;
      lon: number;
      contact?: {
        phone?: string | number;
        email?: string;
      };
      opening_hours?: string;
      description?: string;
      website?: string;
      historic?: {
        type?: string;
        castle_type?: string;
      };
      wiki_and_media?: {
        wikidata?: string;
        wikipedia?: string;
        [key: string]: string | undefined;
      };
      details?: string[];
      place_id: string;
      formatted?: string;
      iso3166_2?: string;
      iso3166_2_sublevel?: string;
    };
};


export type PlaceWikiData = {
    name: string,
    lat: number,
    lon: number,
    imageUrl: string,
    wiki: string,
    countryCode: string
    placeID: string
}


export type MapIDType = "default" | "lightmode" | "darkmode" | "minimalistic" | "satelite"

export type NotifType = "post_reaction" | "post_deleted" | "new_achievement" | "global" | "tagged_in_post"

export type INotification = {
    _id?: string
    seen: boolean
    userIDFrom?: string
    userIDTo: string
    isAppNotification?: boolean
    notifType: NotifType
    createdAt: Date
    postID?: string
    isGlobal?: boolean
    globalMessage?: string
    globalTitle?: string
    achievementID?: AchievementID
    reactionType?: string
}

export interface INotificationWithUserData extends INotification {
    userFrom: { username: string, imageUrl: string }
}

export type IGlobalNotification = {
    _id?: string,
    message: string
    title: string
    createdAt: Date
    createdBy: string
    beenSent: boolean
}

export type CreatePostStepsType = "trip_type" | "place_info" | "upload_images" | "add_note" | "preview"

export type FormState = {
    loading: boolean,
    error: "placeTitle" | "placeName" | ""
    errorMsg: string
}

export type CreatePostErrs = {
    beenThere: boolean
    placeName: boolean
    images: boolean
}

export type AchievementID = "complete_profile" | "first_post" | "visited_10" | "visited_50" | "visited_100" | "want_visit_10" | "tag_user"

export type IAchievement = {
    _id?: string
    code: AchievementID,
    title: string,
    description: string,
    completedBy: string[]
}

export type IUserAchievement = {
    code: string
    completed: boolean
    achievedAt?: Date
    animationShown: boolean
}