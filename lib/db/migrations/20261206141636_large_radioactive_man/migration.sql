PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_location` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`slug` text NOT NULL UNIQUE,
	`description` text,
	`lat` real NOT NULL,
	`long` real NOT NULL,
	`userId` integer NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	CONSTRAINT `fk_location_userId_user_id_fk` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
INSERT INTO `__new_location`(`id`, `name`, `slug`, `description`, `lat`, `long`, `userId`, `createdAt`, `updatedAt`) SELECT `id`, `name`, `slug`, `description`, `lat`, `long`, `userId`, `createdAt`, `updatedAt` FROM `location`;--> statement-breakpoint
DROP TABLE `location`;--> statement-breakpoint
ALTER TABLE `__new_location` RENAME TO `location`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_locationLog` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`slug` text NOT NULL UNIQUE,
	`description` text,
	`startedAt` integer NOT NULL,
	`endedAt` integer NOT NULL,
	`lat` real NOT NULL,
	`long` real NOT NULL,
	`userId` integer NOT NULL,
	`locationId` integer NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	CONSTRAINT `fk_locationLog_userId_location_userId_fk` FOREIGN KEY (`userId`) REFERENCES `location`(`userId`),
	CONSTRAINT `fk_locationLog_locationId_location_id_fk` FOREIGN KEY (`locationId`) REFERENCES `location`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_locationLog`(`id`, `name`, `slug`, `description`, `startedAt`, `endedAt`, `lat`, `long`, `userId`, `locationId`, `createdAt`, `updatedAt`) SELECT `id`, `name`, `slug`, `description`, `startedAt`, `endedAt`, `lat`, `long`, `userId`, `locationId`, `createdAt`, `updatedAt` FROM `locationLog`;--> statement-breakpoint
DROP TABLE `locationLog`;--> statement-breakpoint
ALTER TABLE `__new_locationLog` RENAME TO `locationLog`;--> statement-breakpoint
PRAGMA foreign_keys=ON;