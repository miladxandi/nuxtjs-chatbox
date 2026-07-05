import {selectMessage } from '../../utils/messages'
import {eq} from "drizzle-orm";
import {messagesTable} from "~~/src/db/schema";
export default defineEventHandler(async(event)=>{
    const headers = getHeaders(event);


    if (headers.chat_key){
        const result = await selectMessage(eq(messagesTable.chat_id, headers.chat_key));
        logger.log("info", JSON.stringify(result));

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
