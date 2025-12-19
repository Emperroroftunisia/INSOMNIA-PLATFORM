import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  boolean,
  json,
} from "drizzle-orm/mysql-core";

// ============================================================================
// USERS TABLE - Core authentication and user management
// ============================================================================
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 20 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "patrol", "operator"]).default("user").notNull(),
  language: varchar("language", { length: 10 }).default("en"),
  cityId: int("cityId"),
  avatarUrl: text("avatarUrl"),
  isVerified: mysqlEnum("isVerified", ["yes", "no"]).default("no").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ============================================================================
// SECURITY CITIES TABLE - 1000 cities deployment system
// ============================================================================
export const cities = mysqlTable("cities", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  region: varchar("region", { length: 255 }),
  population: int("population"),
  latitude: varchar("latitude", { length: 20 }),
  longitude: varchar("longitude", { length: 20 }),
  threatLevel: mysqlEnum("threatLevel", ["low", "medium", "high", "critical"]).default("low").notNull(),
  riskScore: int("riskScore").default(0),
  deploymentStatus: mysqlEnum("deploymentStatus", ["pending", "deploying", "active", "suspended", "offline"]).default("pending").notNull(),
  deployedAt: timestamp("deployedAt"),
  totalIncidents: int("totalIncidents").default(0),
  activeIncidents: int("activeIncidents").default(0),
  patrolUnits: int("patrolUnits").default(0),
  cctvCameras: int("cctvCameras").default(0),
  responseTime: int("responseTime"), // in seconds
  crimeIndex: int("crimeIndex").default(50),
  economicIndex: int("economicIndex").default(50),
  timezone: varchar("timezone", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type City = typeof cities.$inferSelect;
export type InsertCity = typeof cities.$inferInsert;

// ============================================================================
// THREAT ZONES TABLE - Zones within cities
// ============================================================================
export const threatZones = mysqlTable("threatZones", {
  id: int("id").autoincrement().primaryKey(),
  cityId: int("cityId").notNull().references(() => cities.id),
  zoneCode: varchar("zoneCode", { length: 20 }).notNull(), // ALPHA, BETA, GAMMA, etc.
  name: varchar("name", { length: 255 }).notNull(),
  threatLevel: mysqlEnum("threatLevel", ["low", "medium", "high", "critical"]).default("medium").notNull(),
  riskScore: int("riskScore").default(50),
  activeIncidents: int("activeIncidents").default(0),
  populationAtRisk: int("populationAtRisk").default(0),
  patrolsAssigned: int("patrolsAssigned").default(0),
  latitude: varchar("latitude", { length: 20 }),
  longitude: varchar("longitude", { length: 20 }),
  radius: int("radius"), // in meters
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ThreatZone = typeof threatZones.$inferSelect;
export type InsertThreatZone = typeof threatZones.$inferInsert;

// ============================================================================
// INCIDENTS TABLE - Crime and threat reporting
// ============================================================================
export const incidents = mysqlTable("incidents", {
  id: int("id").autoincrement().primaryKey(),
  cityId: int("cityId").references(() => cities.id),
  zoneId: int("zoneId").references(() => threatZones.id),
  type: mysqlEnum("type", ["robbery", "assault", "corruption", "threat", "fraud", "vandalism", "smuggling", "other"]).notNull(),
  severity: mysqlEnum("severity", ["low", "medium", "high", "critical"]).default("medium").notNull(),
  status: mysqlEnum("status", ["pending", "investigating", "resolved", "dismissed", "escalated"]).default("pending").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  location: varchar("location", { length: 500 }),
  latitude: varchar("latitude", { length: 20 }),
  longitude: varchar("longitude", { length: 20 }),
  reporterId: int("reporterId").references(() => users.id),
  isAnonymous: mysqlEnum("isAnonymous", ["yes", "no"]).default("yes").notNull(),
  evidenceUrls: text("evidenceUrls"), // JSON array
  assignedTo: int("assignedTo").references(() => users.id),
  language: varchar("language", { length: 10 }).default("en"),
  verifiedAt: timestamp("verifiedAt"),
  resolvedAt: timestamp("resolvedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Incident = typeof incidents.$inferSelect;
export type InsertIncident = typeof incidents.$inferInsert;

// ============================================================================
// AUTHORITY RECORDS TABLE - Corruption and misconduct tracking
// ============================================================================
export const authorityRecords = mysqlTable("authorityRecords", {
  id: int("id").autoincrement().primaryKey(),
  cityId: int("cityId").references(() => cities.id),
  authorityName: varchar("authorityName", { length: 255 }).notNull(),
  position: varchar("position", { length: 255 }),
  department: varchar("department", { length: 255 }),
  misconductType: mysqlEnum("misconductType", ["bribery", "negligence", "abuse_of_power", "fraud", "extortion", "other"]).notNull(),
  caseStatus: mysqlEnum("caseStatus", ["open", "under_investigation", "closed", "dismissed", "convicted"]).default("open").notNull(),
  description: text("description").notNull(),
  evidenceUrls: text("evidenceUrls"), // JSON array
  incidentId: int("incidentId").references(() => incidents.id),
  reporterId: int("reporterId").references(() => users.id),
  isAnonymous: mysqlEnum("isAnonymous", ["yes", "no"]).default("yes").notNull(),
  corruptionScore: int("corruptionScore").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AuthorityRecord = typeof authorityRecords.$inferSelect;
export type InsertAuthorityRecord = typeof authorityRecords.$inferInsert;

// ============================================================================
// CHAT ROOMS TABLE - For anonymous and integrated chats
// ============================================================================
export const chatRooms = mysqlTable("chatRooms", {
  id: int("id").autoincrement().primaryKey(),
  type: mysqlEnum("type", ["anonymous", "whatsapp", "telegram", "facebook", "direct"]).notNull(),
  name: varchar("name", { length: 255 }),
  cityId: int("cityId").references(() => cities.id),
  incidentId: int("incidentId").references(() => incidents.id),
  isEncrypted: mysqlEnum("isEncrypted", ["yes", "no"]).default("yes").notNull(),
  encryptionKey: text("encryptionKey"), // Public key for E2E encryption
  status: mysqlEnum("status", ["active", "archived", "closed"]).default("active").notNull(),
  createdBy: int("createdBy").references(() => users.id),
  externalRoomId: varchar("externalRoomId", { length: 255 }), // For WhatsApp/Telegram/Facebook
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ChatRoom = typeof chatRooms.$inferSelect;
export type InsertChatRoom = typeof chatRooms.$inferInsert;

// ============================================================================
// CHAT MESSAGES TABLE - Messages across all chat platforms
// ============================================================================
export const chatMessages = mysqlTable("chatMessages", {
  id: int("id").autoincrement().primaryKey(),
  roomId: int("roomId").notNull().references(() => chatRooms.id),
  senderId: int("senderId").references(() => users.id),
  senderName: varchar("senderName", { length: 255 }), // For anonymous messages
  content: text("content").notNull(),
  contentType: mysqlEnum("contentType", ["text", "image", "video", "audio", "file", "location"]).default("text").notNull(),
  isEncrypted: mysqlEnum("isEncrypted", ["yes", "no"]).default("yes").notNull(),
  isAnonymous: mysqlEnum("isAnonymous", ["yes", "no"]).default("no").notNull(),
  attachmentUrl: text("attachmentUrl"),
  externalMessageId: varchar("externalMessageId", { length: 255 }), // For external platforms
  platform: mysqlEnum("platform", ["internal", "whatsapp", "telegram", "facebook"]).default("internal").notNull(),
  readAt: timestamp("readAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = typeof chatMessages.$inferInsert;

// ============================================================================
// CHAT PARTICIPANTS TABLE - Room membership
// ============================================================================
export const chatParticipants = mysqlTable("chatParticipants", {
  id: int("id").autoincrement().primaryKey(),
  roomId: int("roomId").notNull().references(() => chatRooms.id),
  userId: int("userId").references(() => users.id),
  anonymousId: varchar("anonymousId", { length: 64 }), // For anonymous participants
  role: mysqlEnum("role", ["member", "moderator", "admin"]).default("member").notNull(),
  externalUserId: varchar("externalUserId", { length: 255 }), // WhatsApp number, Telegram ID, etc.
  platform: mysqlEnum("platform", ["internal", "whatsapp", "telegram", "facebook"]).default("internal").notNull(),
  joinedAt: timestamp("joinedAt").defaultNow().notNull(),
  leftAt: timestamp("leftAt"),
});

export type ChatParticipant = typeof chatParticipants.$inferSelect;
export type InsertChatParticipant = typeof chatParticipants.$inferInsert;

// ============================================================================
// PATROL UNITS TABLE - Security patrol tracking
// ============================================================================
export const patrolUnits = mysqlTable("patrolUnits", {
  id: int("id").autoincrement().primaryKey(),
  cityId: int("cityId").notNull().references(() => cities.id),
  zoneId: int("zoneId").references(() => threatZones.id),
  unitCode: varchar("unitCode", { length: 50 }).notNull(),
  status: mysqlEnum("status", ["available", "on_patrol", "responding", "offline"]).default("available").notNull(),
  latitude: varchar("latitude", { length: 20 }),
  longitude: varchar("longitude", { length: 20 }),
  assignedUserId: int("assignedUserId").references(() => users.id),
  currentIncidentId: int("currentIncidentId").references(() => incidents.id),
  lastCheckIn: timestamp("lastCheckIn"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PatrolUnit = typeof patrolUnits.$inferSelect;
export type InsertPatrolUnit = typeof patrolUnits.$inferInsert;

// ============================================================================
// AUDIT LOGS TABLE - Security audit trail
// ============================================================================
export const auditLogs = mysqlTable("auditLogs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").references(() => users.id),
  action: varchar("action", { length: 100 }).notNull(),
  entityType: varchar("entityType", { length: 50 }).notNull(),
  entityId: int("entityId"),
  details: text("details"), // JSON
  ipAddress: varchar("ipAddress", { length: 45 }),
  userAgent: text("userAgent"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AuditLog = typeof auditLogs.$inferSelect;
export type InsertAuditLog = typeof auditLogs.$inferInsert;

// ============================================================================
// NOTIFICATIONS TABLE - System notifications
// ============================================================================
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").references(() => users.id),
  cityId: int("cityId").references(() => cities.id),
  type: mysqlEnum("type", ["alert", "incident", "system", "chat", "deployment"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  priority: mysqlEnum("priority", ["low", "medium", "high", "critical"]).default("medium").notNull(),
  isRead: mysqlEnum("isRead", ["yes", "no"]).default("no").notNull(),
  actionUrl: text("actionUrl"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;
