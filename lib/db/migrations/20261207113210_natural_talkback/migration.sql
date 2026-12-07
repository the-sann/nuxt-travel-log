ALTER TABLE `location` RENAME COLUMN `userId` TO `user_id`;--> statement-breakpoint
ALTER TABLE `location` RENAME COLUMN `createdAt` TO `created_at`;--> statement-breakpoint
ALTER TABLE `location` RENAME COLUMN `updatedAt` TO `updated_at`;--> statement-breakpoint
ALTER TABLE `locationLog` RENAME COLUMN `startedAt` TO `started_at`;--> statement-breakpoint
ALTER TABLE `locationLog` RENAME COLUMN `endedAt` TO `ended_at`;--> statement-breakpoint
ALTER TABLE `locationLog` RENAME COLUMN `userId` TO `user_id`;--> statement-breakpoint
ALTER TABLE `locationLog` RENAME COLUMN `locationId` TO `location_id`;--> statement-breakpoint
ALTER TABLE `locationLog` RENAME COLUMN `createdAt` TO `created_at`;--> statement-breakpoint
ALTER TABLE `locationLog` RENAME COLUMN `updatedAt` TO `updated_at`;--> statement-breakpoint
ALTER TABLE `locationLogImage` RENAME COLUMN `locationLogId` TO `location_log_id`;--> statement-breakpoint
ALTER TABLE `locationLogImage` RENAME COLUMN `userId` TO `user_id`;--> statement-breakpoint
ALTER TABLE `locationLogImage` RENAME COLUMN `createdAt` TO `created_at`;--> statement-breakpoint
ALTER TABLE `locationLogImage` RENAME COLUMN `updatedAt` TO `updated_at`;