import {eq, SQL} from "drizzle-orm";
import { db, schema } from "~~/src/db/client";
import {logger} from './logger';


export const selectMessage = async (condition?: SQL) => {
    return db.select().from(schema.messagesTable).where(condition);
};

export const selectAllChatIds = async () => {
    return db.select({chat_id: schema.messagesTable.chat_id, text: schema.messagesTable.text}).from(schema.messagesTable).groupBy(schema.messagesTable.chat_id).execute()
};

export const deleteMessage = async (condition: SQL) => {
    return db.delete(schema.messagesTable).where(condition);
};

export const createMessage = async (query: Partial<typeof schema.messagesTable.$inferInsert>) => {
    try {

        await db.insert(schema.messagesTable).values(query).returning();
        return await db.select().from(schema.messagesTable).where(eq(schema.messagesTable.chat_id,query.chat_id));
    } catch (error) {
        logger.log({
            level: 'error',
            message: JSON.stringify(error),
        });
        console.error("createMessage error:", error);
        return false;
    }
};

export const updateMessage = async (
    updateQuery: Partial<typeof schema.messagesTable.$inferInsert>,
    condition: SQL
) => {
    return await db.update(schema.messagesTable).set(updateQuery).where(condition).returning();
};
