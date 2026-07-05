import {selectAllChatIds} from '../../utils/messages'
export default defineEventHandler(async(event)=>{
    const result = await selectAllChatIds();

    return {
        success: !!result,
        data: result,
    };
})
