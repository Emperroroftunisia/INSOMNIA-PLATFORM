CREATE TABLE `auditLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`action` varchar(100) NOT NULL,
	`entityType` varchar(50) NOT NULL,
	`entityId` int,
	`details` text,
	`ipAddress` varchar(45),
	`userAgent` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `auditLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `authorityRecords` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cityId` int,
	`authorityName` varchar(255) NOT NULL,
	`position` varchar(255),
	`department` varchar(255),
	`misconductType` enum('bribery','negligence','abuse_of_power','fraud','extortion','other') NOT NULL,
	`caseStatus` enum('open','under_investigation','closed','dismissed','convicted') NOT NULL DEFAULT 'open',
	`description` text NOT NULL,
	`evidenceUrls` text,
	`incidentId` int,
	`reporterId` int,
	`isAnonymous` enum('yes','no') NOT NULL DEFAULT 'yes',
	`corruptionScore` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `authorityRecords_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `chatMessages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`roomId` int NOT NULL,
	`senderId` int,
	`senderName` varchar(255),
	`content` text NOT NULL,
	`contentType` enum('text','image','video','audio','file','location') NOT NULL DEFAULT 'text',
	`isEncrypted` enum('yes','no') NOT NULL DEFAULT 'yes',
	`isAnonymous` enum('yes','no') NOT NULL DEFAULT 'no',
	`attachmentUrl` text,
	`externalMessageId` varchar(255),
	`platform` enum('internal','whatsapp','telegram','facebook') NOT NULL DEFAULT 'internal',
	`readAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `chatMessages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `chatParticipants` (
	`id` int AUTO_INCREMENT NOT NULL,
	`roomId` int NOT NULL,
	`userId` int,
	`anonymousId` varchar(64),
	`role` enum('member','moderator','admin') NOT NULL DEFAULT 'member',
	`externalUserId` varchar(255),
	`platform` enum('internal','whatsapp','telegram','facebook') NOT NULL DEFAULT 'internal',
	`joinedAt` timestamp NOT NULL DEFAULT (now()),
	`leftAt` timestamp,
	CONSTRAINT `chatParticipants_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `chatRooms` (
	`id` int AUTO_INCREMENT NOT NULL,
	`type` enum('anonymous','whatsapp','telegram','facebook','direct') NOT NULL,
	`name` varchar(255),
	`cityId` int,
	`incidentId` int,
	`isEncrypted` enum('yes','no') NOT NULL DEFAULT 'yes',
	`encryptionKey` text,
	`status` enum('active','archived','closed') NOT NULL DEFAULT 'active',
	`createdBy` int,
	`externalRoomId` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `chatRooms_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`country` varchar(100) NOT NULL,
	`region` varchar(255),
	`population` int,
	`latitude` varchar(20),
	`longitude` varchar(20),
	`threatLevel` enum('low','medium','high','critical') NOT NULL DEFAULT 'low',
	`riskScore` int DEFAULT 0,
	`deploymentStatus` enum('pending','deploying','active','suspended','offline') NOT NULL DEFAULT 'pending',
	`deployedAt` timestamp,
	`totalIncidents` int DEFAULT 0,
	`activeIncidents` int DEFAULT 0,
	`patrolUnits` int DEFAULT 0,
	`cctvCameras` int DEFAULT 0,
	`responseTime` int,
	`crimeIndex` int DEFAULT 50,
	`economicIndex` int DEFAULT 50,
	`timezone` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cities_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `incidents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cityId` int,
	`zoneId` int,
	`type` enum('robbery','assault','corruption','threat','fraud','vandalism','smuggling','other') NOT NULL,
	`severity` enum('low','medium','high','critical') NOT NULL DEFAULT 'medium',
	`status` enum('pending','investigating','resolved','dismissed','escalated') NOT NULL DEFAULT 'pending',
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`location` varchar(500),
	`latitude` varchar(20),
	`longitude` varchar(20),
	`reporterId` int,
	`isAnonymous` enum('yes','no') NOT NULL DEFAULT 'yes',
	`evidenceUrls` text,
	`assignedTo` int,
	`language` varchar(10) DEFAULT 'en',
	`verifiedAt` timestamp,
	`resolvedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `incidents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`cityId` int,
	`type` enum('alert','incident','system','chat','deployment') NOT NULL,
	`title` varchar(255) NOT NULL,
	`content` text NOT NULL,
	`priority` enum('low','medium','high','critical') NOT NULL DEFAULT 'medium',
	`isRead` enum('yes','no') NOT NULL DEFAULT 'no',
	`actionUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `patrolUnits` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cityId` int NOT NULL,
	`zoneId` int,
	`unitCode` varchar(50) NOT NULL,
	`status` enum('available','on_patrol','responding','offline') NOT NULL DEFAULT 'available',
	`latitude` varchar(20),
	`longitude` varchar(20),
	`assignedUserId` int,
	`currentIncidentId` int,
	`lastCheckIn` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `patrolUnits_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `threatZones` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cityId` int NOT NULL,
	`zoneCode` varchar(20) NOT NULL,
	`name` varchar(255) NOT NULL,
	`threatLevel` enum('low','medium','high','critical') NOT NULL DEFAULT 'medium',
	`riskScore` int DEFAULT 50,
	`activeIncidents` int DEFAULT 0,
	`populationAtRisk` int DEFAULT 0,
	`patrolsAssigned` int DEFAULT 0,
	`latitude` varchar(20),
	`longitude` varchar(20),
	`radius` int,
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `threatZones_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','patrol','operator') NOT NULL DEFAULT 'user';--> statement-breakpoint
ALTER TABLE `users` ADD `phone` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `language` varchar(10) DEFAULT 'en';--> statement-breakpoint
ALTER TABLE `users` ADD `cityId` int;--> statement-breakpoint
ALTER TABLE `users` ADD `avatarUrl` text;--> statement-breakpoint
ALTER TABLE `users` ADD `isVerified` enum('yes','no') DEFAULT 'no' NOT NULL;--> statement-breakpoint
ALTER TABLE `auditLogs` ADD CONSTRAINT `auditLogs_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `authorityRecords` ADD CONSTRAINT `authorityRecords_cityId_cities_id_fk` FOREIGN KEY (`cityId`) REFERENCES `cities`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `authorityRecords` ADD CONSTRAINT `authorityRecords_incidentId_incidents_id_fk` FOREIGN KEY (`incidentId`) REFERENCES `incidents`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `authorityRecords` ADD CONSTRAINT `authorityRecords_reporterId_users_id_fk` FOREIGN KEY (`reporterId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chatMessages` ADD CONSTRAINT `chatMessages_roomId_chatRooms_id_fk` FOREIGN KEY (`roomId`) REFERENCES `chatRooms`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chatMessages` ADD CONSTRAINT `chatMessages_senderId_users_id_fk` FOREIGN KEY (`senderId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chatParticipants` ADD CONSTRAINT `chatParticipants_roomId_chatRooms_id_fk` FOREIGN KEY (`roomId`) REFERENCES `chatRooms`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chatParticipants` ADD CONSTRAINT `chatParticipants_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chatRooms` ADD CONSTRAINT `chatRooms_cityId_cities_id_fk` FOREIGN KEY (`cityId`) REFERENCES `cities`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chatRooms` ADD CONSTRAINT `chatRooms_incidentId_incidents_id_fk` FOREIGN KEY (`incidentId`) REFERENCES `incidents`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chatRooms` ADD CONSTRAINT `chatRooms_createdBy_users_id_fk` FOREIGN KEY (`createdBy`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `incidents` ADD CONSTRAINT `incidents_cityId_cities_id_fk` FOREIGN KEY (`cityId`) REFERENCES `cities`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `incidents` ADD CONSTRAINT `incidents_zoneId_threatZones_id_fk` FOREIGN KEY (`zoneId`) REFERENCES `threatZones`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `incidents` ADD CONSTRAINT `incidents_reporterId_users_id_fk` FOREIGN KEY (`reporterId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `incidents` ADD CONSTRAINT `incidents_assignedTo_users_id_fk` FOREIGN KEY (`assignedTo`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `notifications` ADD CONSTRAINT `notifications_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `notifications` ADD CONSTRAINT `notifications_cityId_cities_id_fk` FOREIGN KEY (`cityId`) REFERENCES `cities`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `patrolUnits` ADD CONSTRAINT `patrolUnits_cityId_cities_id_fk` FOREIGN KEY (`cityId`) REFERENCES `cities`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `patrolUnits` ADD CONSTRAINT `patrolUnits_zoneId_threatZones_id_fk` FOREIGN KEY (`zoneId`) REFERENCES `threatZones`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `patrolUnits` ADD CONSTRAINT `patrolUnits_assignedUserId_users_id_fk` FOREIGN KEY (`assignedUserId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `patrolUnits` ADD CONSTRAINT `patrolUnits_currentIncidentId_incidents_id_fk` FOREIGN KEY (`currentIncidentId`) REFERENCES `incidents`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `threatZones` ADD CONSTRAINT `threatZones_cityId_cities_id_fk` FOREIGN KEY (`cityId`) REFERENCES `cities`(`id`) ON DELETE no action ON UPDATE no action;