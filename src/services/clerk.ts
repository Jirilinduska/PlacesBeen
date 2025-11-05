import { deleteImageFromCloudinary } from "@/app/actions"
import { handleError } from "@/helpers/handleError"
import { ISearchClerkUsers, IUserRoles, MapIDType } from "@/interfaces/interfaces"
import { getPublicIdFromUrl } from "@/lib/cloudinary"
import { auth, clerkClient } from "@clerk/nextjs/server"
import { createActivityService } from "./activities"
import { UserMongo } from "@/models/UserMongo"

export type GetUserFromClerkServiceType =
  | { success: true, username: string, imageUrl: string, id: string, locked: boolean, role: IUserRoles | null, lastActiveAt: number | null }
  | { success: false, errMsg: string }


export async function getUserFromClerkService(userID: string) : Promise<GetUserFromClerkServiceType> {
    try {
        const client = await clerkClient()
        const user = await client.users.getUser(userID)

        if(!user) return { success: false, errMsg: "User not found" }

        return { 
            success: true, 
            imageUrl: user.imageUrl || "", 
            username: user.username ?? "(no username)",
            id: user.id,
            locked: user.locked,
            role: user.publicMetadata.role as IUserRoles ?? null,
            lastActiveAt: user.lastActiveAt || null
        }


    } catch (err: unknown) {
        if (
          typeof err === "object" &&
          err !== null &&
          "status" in err &&
          (err as { status: number }).status === 404
        ) {
          return { success: false, errMsg: "User not found" }
        }
    
        const { errMsg } = await handleError(err, {
          action: "Get user from clerk",
          component: "getUserFromClerkService()",
          input: { userID },
        })
        return { success: false, errMsg }
      }
}

export type SearchUsersFromClerkServiceType =
  | { success: true, users: ISearchClerkUsers[] }
  | { success: false, errMsg: string }


export async function searchUsersFromClerkService(searchValue: string, excludeCurrentUser?: boolean, excludeUsers?: string[]) : Promise<SearchUsersFromClerkServiceType> {
    try {
        const client = await clerkClient()
        const usersListClerk = await client.users.getUserList()
        const usersList = usersListClerk.data ?? []
        const value = searchValue.toLowerCase().trim()

        if (!value) { 
            return { success: true, users: [] }
        }

        let currentUserId: string | null = null
        if (excludeCurrentUser) {
            const { userId } = await auth()
            currentUserId = userId
        }

        const filtered = usersList
            .filter(u =>
                (!currentUserId || u.id !== currentUserId) &&
                (!excludeUsers || !excludeUsers.includes(u.id)) &&
                (
                (u.username && u.username.toLowerCase().includes(value)) ||
                (u.emailAddresses?.some(e => e.emailAddress.toLowerCase().includes(value)))
                )
            )
            .map(u => ({
                id: u.id,
                username: u.username ?? "(no username)",
                imageUrl: u.imageUrl,
                locked: u.locked,
                role: u.publicMetadata.role as IUserRoles ?? null,
                lastActiveAt: u.lastActiveAt
        }))
        .slice(0, 3)
 
        return { success: true, users: filtered }
    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Search input, serach users from clerk",        
            component: "searchUsersFromClerkService()",
            input: { searchValue }
        })
        return { success: false, errMsg }
    }
}

export type GetUserNameFromClerkServiceType =
  | { success: true, username: string }
  | { success: false, errMsg: string }

export async function getUsernameFromClerkService(userID: string) : Promise<GetUserNameFromClerkServiceType> {
    try {
        const client = await clerkClient()
        const user = await client.users.getUser(userID)
        const username = user.username || ""
        return { success: true, username }
    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Get clerk username",        
            component: "getUsernameFromClerkService()",
            input: { userID }
        })
        return { success: false, errMsg }
    }
}


export type SetUserLockServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function setUserLockService(userID: string) : Promise<SetUserLockServiceType> {
    try {
        const { userId: authUserID } = await auth()
        if(!authUserID) return { success: false, errMsg: "Unauthorized" }
        const client = await clerkClient()
        const user = await client.users.getUser(userID)
        if(user.locked) {
            await client.users.unlockUser(userID)
            await createActivityService(authUserID, "unlock_user", "", "", userID)
        } else {
            await client.users.lockUser(userID)
            await createActivityService(authUserID, "lock_user", "", "", userID)
        }
        return { success: true }
    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Set User Lock",        
            component: "setUserLockService()",
            input: { userID }
        })
        return { success: false, errMsg }
    }
}


export type ChangeUsernameClerkServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function changeUsernameClerkService(userId: string, newUsername: string) : Promise<ChangeUsernameClerkServiceType> {
    try {
        if(!newUsername) return { success: false, errMsg: "Username cannot be empty" }
        if(newUsername.trim().length < 3) return { success: false, errMsg: "Username must be at least 3 characters long" }
        if(newUsername.trim().length < 3) return { success: false, errMsg: "Username must be at least 3 characters long" }
        if (!/^[a-zA-Z0-9._]+$/.test(newUsername)) return { success: false, errMsg: "Username may only contain letters, numbers, underscores, or periods" }
        if(newUsername.trim().length > 30) return { success: false, errMsg: "Username cannot exceed 30 characters" } 
        const client = await clerkClient()
        await client.users.updateUser(userId, {username: newUsername})
        return { success: true }   
    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Change clerk user name",        
            component: "changeUsernameClerkService()",
            input: { userId, newUsername }
        })
        return { success: false, errMsg }
    }
}

export type ChangeImageClerkServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function changeImageClerkService(formData: FormData) : Promise<ChangeImageClerkServiceType> {

    try {
        const { userId } = await auth()
        if (!userId) throw new Error("Unauthorized")
        
        const file = formData.get("file") as File | null
        if (!file) throw new Error("No file uploaded")
            
        const client = await clerkClient()
        await client.users.updateUserProfileImage(userId, { file })

        return { success: true }   
    } catch (error) {
        const { errMsg } = await handleError(error, {
            action: "Change clerk image",        
            component: "changeImageClerkService()",
            input: { formData }
        })
        return { success: false, errMsg }
    }
}

export type DeleteUserImgServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function deleteUserImgService(userIdToDelete: string) : Promise<DeleteUserImgServiceType> {
    try {

        const client = await clerkClient()
        const userClerk = await client.users.getUser(userIdToDelete)

        if(!userClerk) {
            throw new Error("User not found in clerk database")
        }

        const currentImg = userClerk.imageUrl

        const isCloudinary = currentImg?.includes("res.cloudinary.com")
        if(isCloudinary) {
            const publicID = getPublicIdFromUrl(currentImg)
            if(publicID) await deleteImageFromCloudinary(publicID)
        }
        await client.users.deleteUserProfileImage(userIdToDelete)
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Delete user profile image",        
            component: "deleteUserImgService()",
            input: { userIdToDelete }
        })
        return { success: false, errMsg }
    }
}

export type SetUserRoleServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function setUserRoleService(role: IUserRoles, userId: string) : Promise<SetUserRoleServiceType> {
    try {
        const client = await clerkClient()
        await client.users.updateUser(userId, {
            publicMetadata: { role }
        })
        return { success: true }
    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Set user role",
            component: "setUserRoleService()",
            input: { role, userId }
        })
        return { success: false, errMsg }
    }
}

export type GetClerkUsersServiceType =
  | { success: true, users: ISearchClerkUsers[] }
  | { success: false, errMsg: string }

export async function getClerkUsersService(skip: number) : Promise<GetClerkUsersServiceType> {
    try {
        const client = await clerkClient()
        const users = (await client.users.getUserList({ limit: 5, offset: skip })).data

        const filtered = users
            .map(u => ({
                id: u.id,
                username: u.username ?? "(no username)",
                imageUrl: u.imageUrl,
                locked: u.locked,
                role: u.publicMetadata.role as IUserRoles ?? null,
                lastActiveAt: u.lastActiveAt
        }))

        return { success: true, users: filtered }

    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Get Users List",
            component: "getClerkUserssService()",
            input: { skip }
        })
        return { success: false, errMsg }
    }
}

export type SetMapIDServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function setMapIDService(mapID: MapIDType) : Promise<SetMapIDServiceType> {
    try {
        const { userId } = await auth()
        if (!userId) return { success: false, errMsg: "Not authenticated" }
        const client = await clerkClient()
        const user = await client.users.getUser(userId)
        await client.users.updateUser(userId, {
          publicMetadata: {
            ...user.publicMetadata,
            mapID: mapID,
          },
        })
        return { success: true  }

    } catch (error: unknown) {
        const { errMsg } = await handleError(error, {
            action: "Set Map ID ",
            component: "setMapIDService()",
            input: { mapID }
        })
        return { success: false, errMsg: errMsg }
    }
}

export type CreateUserByAdminServiceType =
  | { success: true }
  | { success: false, errMsg: string }

export async function createUserByAdminService(username: string, emailAddress: string, password: string, canBeDeleted: boolean, firstName?: string, lastName?: string) : Promise<CreateUserByAdminServiceType> {

    if(!username) return { success: false, errMsg: "Please enter username" }
    if(username.trim().length < 3) return { success: false, errMsg: "Username must be at least 3 characters long" }
    if(username.trim().length < 3) return { success: false, errMsg: "Username must be at least 3 characters long" }
    if (!/^[a-zA-Z0-9._]+$/.test(username)) return { success: false, errMsg: "Username may only contain letters, numbers, underscores, or periods" }
    if(username.trim().length > 30) return { success: false, errMsg: "Username cannot exceed 30 characters" } 
    if(!emailAddress) return { success: false, errMsg: "Please enter email adress" }
    if(!password) return { success: false, errMsg: "Please enter password" }
    if(password.length < 8) return { success: false, errMsg: "Password must be at least 8 characters long" }
    if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/.test(password)) {
        return { success: false, errMsg: "Password must be at least 8 characters long and include uppercase, lowercase, number and special character" }
    }
    
    try {
        const client = await clerkClient()

        const existing = await client.users.getUserList({ emailAddress: [emailAddress] });
        if (existing.data.length > 0) {
          return { success: false, errMsg: "This email is already registered" }
        }

        const newUser = await client.users.createUser({ 
            username: username.toLowerCase().trim(),
            emailAddress: [emailAddress.trim()],
            password,
            firstName,
            lastName
        })

        await client.users.updateUser(newUser.id, {
            publicMetadata: {
              role: "user",
              mapID: "default",
              canBeDeleted
            },
          })

        await UserMongo.create({ 
            profileBgImg: "",
            userIDClerk: newUser.id,
            geogeoapifyPlaceIDs: [],
            achievements: []
        })

        return { success: true }
    } catch (error: unknown) {
        console.log(error)
        const { errMsg } = await handleError(error, {
            action: "Create user by admin",
            component: "createUserByAdminService()",
            input: { username, emailAddress, password, firstName, lastName }
        })
        return { success: false, errMsg }
    }  
}