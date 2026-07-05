CREATE TABLE `messages` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`sender_id` integer NOT NULL,
	`chat_id` text NOT NULL,
	`sender_type` text DEFAULT 'human',
	`text` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`age` integer NOT NULL,
	`status` integer DEFAULT true,
	`phone` text NOT NULL UNIQUE
);
