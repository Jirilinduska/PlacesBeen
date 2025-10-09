import { IUserRoles } from "@/interfaces/interfaces"
import { auth, clerkClient } from "@clerk/nextjs/server"

type IsAdminResult = { succ: boolean; isAdmin?: boolean; errorMsg?: string };

export const isAdminHelper = async (allowSubadmin = false): Promise<IsAdminResult> => {

    const { userId } = await auth()
    if (!userId) return { succ: false, errorMsg: "Unauthorized" }
    
    const client = await clerkClient()
    const role = (await client.users.getUser(userId)).publicMetadata.role as IUserRoles

    if(!role) return { succ: false, errorMsg: `Not Allowed`}
    if (role === "admin") return { succ: true, isAdmin: true }
    if (allowSubadmin && role === "subadmin") return { succ: true, isAdmin: true }

    // TODO - smazat 
    // const result = await getUserFromMongo(userId)

    return { succ: false, errorMsg: `Not Allowed` }
}