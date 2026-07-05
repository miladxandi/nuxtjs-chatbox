import { SQL } from "drizzle-orm";
import { db, schema } from "~~/src/db/client";
import {logger} from './logger';


export const selectUser = async (condition: SQL) => {
    return db.select().from(schema.usersTable).where(condition);
};

export const deleteUser = async (condition: SQL) => {
    return db.delete(schema.usersTable).where(condition);
};

export const createUser = async (query: string) => {
    try {

        const [result] = await db.insert(schema.usersTable).values(query).returning();

        return result;
    } catch (error) {
        logger.log({
            level: 'error',
            message: JSON.stringify(error),
        });
        console.error("createUser error:", error);
        return false;
    }
};

export const updateUser = async (
    updateQuery: Partial<typeof schema.usersTable.$inferInsert>,
    condition: SQL
) => {
    return await db.update(schema.usersTable).set(updateQuery).where(condition).returning();
};
