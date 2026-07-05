import {createUser} from "#server/utils/users";
import {logger} from '../../utils/logger';

export default defineEventHandler(async (event) => {
    const body = await readBody(event);

    logger.log({
        level: 'info',
        message: JSON.stringify(body),
    });

    const result = await createUser(body);

    return {
        success: !!result,
        data: result,
    };
})
