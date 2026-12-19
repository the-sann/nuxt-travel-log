PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_locationLog` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`description` text,
	`started_at` integer NOT NULL,
	`ended_at` integer NOT NULL,
	`lat` real NOT NULL,
	`long` real NOT NULL,
	`location_id` integer NOT NULL,
	`user_id` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	CONSTRAINT `fk_locationLog_location_id_location_id_fk` FOREIGN KEY (`location_id`) REFERENCES `location`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_locationLog_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
INSERT INTO `__new_locationLog`(`id`, `name`, `description`, `started_at`, `ended_at`, `lat`, `long`, `location_id`, `user_id`, `created_at`, `updated_at`) SELECT `id`, `name`, `description`, `started_at`, `ended_at`, `lat`, `long`, `location_id`, `user_id`, `created_at`, `updated_at` FROM `locationLog`;--> statement-breakpoint
DROP TABLE `locationLog`;--> statement-breakpoint
ALTER TABLE `__new_locationLog` RENAME TO `locationLog`;--> statement-breakpoint
PRAGMA foreign_keys=ON;