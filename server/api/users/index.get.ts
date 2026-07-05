import {eq} from "drizzle-orm";
import {usersTable} from "~~/src/db/schema";

export default defineEventHandler(async (event) => {
    const headers = getHeaders(event)

    if (headers["user_id"]){
        const result = await selectUser(eq(usersTable.id, headers["user_id"]));
        return {
            success: !!result,
            data: result,
        };
    }
    return {
        success: false,
        data: [],
    };
})
