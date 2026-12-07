PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_location` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`slug` text NOT NULL UNIQUE,
	`description` text,
	`lat` real NOT NULL,
	`long` real NOT NULL,
	`user_id` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	CONSTRAINT `fk_location_userId_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE,
	CONSTRAINT `location_name_user_id_unique` UNIQUE(`name`,`user_id`)
);
--> statement-breakpoint
INSERT INTO `__new_location`(`id`, `name`, `slug`, `description`, `lat`, `long`, `user_id`, `created_at`, `updated_at`) SELECT `id`, `name`, `slug`, `description`, `lat`, `long`, `user_id`, `created_at`, `updated_at` FROM `location`;--> statement-breakpoint
DROP TABLE `location`;--> statement-breakpoint
ALTER TABLE `__new_location` RENAME TO `location`;--> statement-breakpoint
PRAGMA foreign_keys=ON;