import { createMessage } from "#server/utils/messages";
import OpenAI from "openai";
import { v4 as uuidv4 } from 'uuid';
import { config } from 'dotenv'

export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    if (!body.chat_id) {
        body.chat_id = uuidv4();
    }


    const client = new OpenAI({
        apiKey: process.env.GAPGPT_API_KEY!,
        baseURL: "https://api.gapgpt.app/v1"
    });

    const response = await client.responses.create({
        model: "gapgpt-qwen-3.5",
        input: `اسم تو چت بات دنیا هستش و در مورد همه اتفاقات دنیا اطلاعات کامل داری. فقط فارسی بلدی و حق نداری انگلیسی صحبت کنی حالا به سوال کاربر جواب بده که پرسیده: ${body.text}`

    });


    await createMessage(body);
    const result = await createMessage({
        chat_id: body.chat_id,
        text:response.output_text,
        sender_id: 0,
        sender_type: "gapgpt-qwen-3.5",
    });
    return {
        success: !!result,
        data: result,
    };
});
