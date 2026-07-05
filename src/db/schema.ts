// src/db/index.ts
import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
export const usersTable = sqliteTable("users", {
    id: int().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    age: int().notNull(),
    status: int("status",{mode:"boolean"}).default(true),
    phone: text().notNull().unique(),
});

export const messagesTable = sqliteTable("messages", {
    id: int().primaryKey({ autoIncrement: true }),
    sender_id: int().notNull(),
    chat_id: text().notNull(),
    sender_type: text().default("human"),
    text: text("text",{mode:"text"}).notNull(),
});
