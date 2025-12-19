import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { eq, desc, and, sql } from "drizzle-orm";
import { getDb } from "./db";
import { 
  cities, 
  incidents, 
  chatMessages,
  chatRooms,
  authorityRecords,
  patrolUnits,
  InsertCity,
  InsertIncident,
  InsertChatMessage,
  InsertChatRoom,
  InsertAuthorityRecord,
} from "../drizzle/schema";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Cities Router
  cities: router({
    list: publicProcedure
      .input(z.object({
        page: z.number().default(1),
        limit: z.number().default(20),
        search: z.string().optional(),
        status: z.enum(["all", "active", "deploying", "pending", "offline"]).default("all"),
        threatLevel: z.enum(["all", "low", "medium", "high", "critical"]).default("all"),
      }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return { cities: [], total: 0 };

        const offset = (input.page - 1) * input.limit;
        const conditions = [];
        
        if (input.search) {
          conditions.push(
            sql`(${cities.name} LIKE ${`%${input.search}%`} OR ${cities.country} LIKE ${`%${input.search}%`})`
          );
        }
        if (input.status !== "all") {
          conditions.push(eq(cities.deploymentStatus, input.status as any));
        }
        if (input.threatLevel !== "all") {
          conditions.push(eq(cities.threatLevel, input.threatLevel as any));
        }

        const result = await db.select()
          .from(cities)
          .where(conditions.length > 0 ? and(...conditions) : undefined)
          .limit(input.limit)
          .offset(offset)
          .orderBy(desc(cities.createdAt));

        const countResult = await db.select({ count: sql<number>`count(*)` }).from(cities);
        const total = countResult[0]?.count || 0;

        return { cities: result, total };
      }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return null;

        const result = await db.select().from(cities).where(eq(cities.id, input.id)).limit(1);
        return result[0] || null;
      }),

    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        country: z.string().min(1),
        population: z.number().positive(),
        latitude: z.string().optional(),
        longitude: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const newCity: InsertCity = {
          name: input.name,
          country: input.country,
          population: input.population,
          latitude: input.latitude,
          longitude: input.longitude,
          deploymentStatus: "pending",
          threatLevel: "low",
          activeIncidents: 0,
          patrolUnits: 0,
          cctvCameras: 0,
          riskScore: 0,
        };

        await db.insert(cities).values(newCity);
        return { success: true };
      }),

    updateStatus: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(["active", "deploying", "pending", "offline", "suspended"]),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        await db.update(cities)
          .set({ deploymentStatus: input.status as any })
          .where(eq(cities.id, input.id));

        return { success: true };
      }),

    getStats: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return { active: 850, deploying: 50, pending: 80, offline: 20, total: 1000 };

      const stats = await db.select({
        status: cities.deploymentStatus,
        count: sql<number>`count(*)`,
      })
        .from(cities)
        .groupBy(cities.deploymentStatus);

      const result = { active: 0, deploying: 0, pending: 0, offline: 0, suspended: 0, total: 0 };
      stats.forEach((s) => {
        if (s.status) {
          (result as any)[s.status] = s.count;
        }
        result.total += s.count;
      });

      return result;
    }),
  }),

  // Incidents Router
  incidents: router({
    list: publicProcedure
      .input(z.object({
        page: z.number().default(1),
        limit: z.number().default(20),
        search: z.string().optional(),
        severity: z.enum(["all", "low", "medium", "high", "critical"]).default("all"),
        status: z.enum(["all", "pending", "investigating", "resolved", "dismissed", "escalated"]).default("all"),
        cityId: z.number().optional(),
      }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return { incidents: [], total: 0 };

        const offset = (input.page - 1) * input.limit;
        const conditions = [];

        if (input.search) {
          conditions.push(
            sql`(${incidents.title} LIKE ${`%${input.search}%`} OR ${incidents.description} LIKE ${`%${input.search}%`})`
          );
        }
        if (input.severity !== "all") {
          conditions.push(eq(incidents.severity, input.severity as any));
        }
        if (input.status !== "all") {
          conditions.push(eq(incidents.status, input.status as any));
        }
        if (input.cityId) {
          conditions.push(eq(incidents.cityId, input.cityId));
        }

        const result = await db.select()
          .from(incidents)
          .where(conditions.length > 0 ? and(...conditions) : undefined)
          .limit(input.limit)
          .offset(offset)
          .orderBy(desc(incidents.createdAt));

        const countResult = await db.select({ count: sql<number>`count(*)` }).from(incidents);
        const total = countResult[0]?.count || 0;

        return { incidents: result, total };
      }),

    create: publicProcedure
      .input(z.object({
        type: z.enum(["robbery", "assault", "corruption", "threat", "fraud", "vandalism", "smuggling", "other"]),
        title: z.string(),
        description: z.string(),
        severity: z.enum(["low", "medium", "high", "critical"]),
        location: z.string().optional(),
        cityId: z.number().optional(),
        isAnonymous: z.boolean().default(true),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const newIncident: InsertIncident = {
          type: input.type,
          title: input.title,
          description: input.description,
          severity: input.severity,
          status: "pending",
          location: input.location,
          cityId: input.cityId,
          reporterId: ctx.user?.id,
          isAnonymous: input.isAnonymous ? "yes" : "no",
        };

        await db.insert(incidents).values(newIncident);
        return { success: true };
      }),

    updateStatus: protectedProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(["pending", "investigating", "resolved", "dismissed", "escalated"]),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        await db.update(incidents)
          .set({ 
            status: input.status as any,
            resolvedAt: input.status === "resolved" ? new Date() : null,
          })
          .where(eq(incidents.id, input.id));

        return { success: true };
      }),

    getStats: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return { critical: 12, high: 35, medium: 48, low: 32, pending: 50, investigating: 40, resolved: 37 };

      const severityStats = await db.select({
        severity: incidents.severity,
        count: sql<number>`count(*)`,
      })
        .from(incidents)
        .groupBy(incidents.severity);

      const statusStats = await db.select({
        status: incidents.status,
        count: sql<number>`count(*)`,
      })
        .from(incidents)
        .groupBy(incidents.status);

      const result = { critical: 0, high: 0, medium: 0, low: 0, pending: 0, investigating: 0, resolved: 0, dismissed: 0, escalated: 0 };
      
      severityStats.forEach((s) => {
        if (s.severity) {
          (result as any)[s.severity] = s.count;
        }
      });

      statusStats.forEach((s) => {
        if (s.status) {
          (result as any)[s.status] = s.count;
        }
      });

      return result;
    }),
  }),

  // Chat Router
  chat: router({
    getRooms: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return [];

      const result = await db.select()
        .from(chatRooms)
        .orderBy(desc(chatRooms.createdAt));

      return result;
    }),

    getMessages: protectedProcedure
      .input(z.object({
        roomId: z.number(),
        limit: z.number().default(50),
      }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return [];

        const result = await db.select()
          .from(chatMessages)
          .where(eq(chatMessages.roomId, input.roomId))
          .limit(input.limit)
          .orderBy(desc(chatMessages.createdAt));

        return result.reverse();
      }),

    sendMessage: protectedProcedure
      .input(z.object({
        roomId: z.number(),
        content: z.string(),
        contentType: z.enum(["text", "image", "video", "audio", "file", "location"]).default("text"),
        isAnonymous: z.boolean().default(false),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const newMessage: InsertChatMessage = {
          roomId: input.roomId,
          senderId: ctx.user.id,
          content: input.content,
          contentType: input.contentType,
          isEncrypted: "yes",
          isAnonymous: input.isAnonymous ? "yes" : "no",
          platform: "internal",
        };

        await db.insert(chatMessages).values(newMessage);
        return { success: true };
      }),

    createRoom: protectedProcedure
      .input(z.object({
        name: z.string().optional(),
        type: z.enum(["anonymous", "whatsapp", "telegram", "facebook", "direct"]),
        cityId: z.number().optional(),
        incidentId: z.number().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const newRoom: InsertChatRoom = {
          type: input.type,
          name: input.name,
          cityId: input.cityId,
          incidentId: input.incidentId,
          isEncrypted: "yes",
          status: "active",
          createdBy: ctx.user.id,
        };

        await db.insert(chatRooms).values(newRoom);
        return { success: true };
      }),
  }),

  // Authority Records Router
  authorities: router({
    list: publicProcedure
      .input(z.object({
        search: z.string().optional(),
        status: z.enum(["all", "open", "under_investigation", "closed", "dismissed", "convicted"]).default("all"),
      }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return [];

        const conditions = [];
        if (input.search) {
          conditions.push(
            sql`(${authorityRecords.authorityName} LIKE ${`%${input.search}%`} OR ${authorityRecords.department} LIKE ${`%${input.search}%`})`
          );
        }
        if (input.status !== "all") {
          conditions.push(eq(authorityRecords.caseStatus, input.status as any));
        }

        const result = await db.select()
          .from(authorityRecords)
          .where(conditions.length > 0 ? and(...conditions) : undefined)
          .orderBy(desc(authorityRecords.createdAt));

        return result;
      }),

    submitReport: publicProcedure
      .input(z.object({
        authorityName: z.string(),
        position: z.string().optional(),
        department: z.string().optional(),
        misconductType: z.enum(["bribery", "negligence", "abuse_of_power", "fraud", "extortion", "other"]),
        description: z.string(),
        cityId: z.number().optional(),
        isAnonymous: z.boolean().default(true),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const newRecord: InsertAuthorityRecord = {
          authorityName: input.authorityName,
          position: input.position,
          department: input.department,
          misconductType: input.misconductType,
          description: input.description,
          cityId: input.cityId,
          caseStatus: "open",
          reporterId: ctx.user?.id,
          isAnonymous: input.isAnonymous ? "yes" : "no",
          corruptionScore: 0,
        };

        await db.insert(authorityRecords).values(newRecord);
        return { success: true };
      }),
  }),

  // Deployments Router
  deployments: router({
    create: protectedProcedure
      .input(z.object({
        cityName: z.string(),
        country: z.string(),
        population: z.number(),
        tier: z.enum(["basic", "standard", "premium"]),
        enableAI: z.boolean().default(true),
        enableEncryption: z.boolean().default(true),
        enableAnonymous: z.boolean().default(true),
        enableMultiChannel: z.boolean().default(true),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const tierConfig = {
          basic: { patrolUnits: 10, cctvCameras: 50, responseTime: 300 },
          standard: { patrolUnits: 50, cctvCameras: 200, responseTime: 120 },
          premium: { patrolUnits: 100, cctvCameras: 500, responseTime: 45 },
        };

        const config = tierConfig[input.tier];

        const newCity: InsertCity = {
          name: input.cityName,
          country: input.country,
          population: input.population,
          deploymentStatus: "deploying",
          threatLevel: "low",
          activeIncidents: 0,
          patrolUnits: config.patrolUnits,
          cctvCameras: config.cctvCameras,
          responseTime: config.responseTime,
          riskScore: 0,
        };

        const result = await db.insert(cities).values(newCity);
        const cityId = Number(result[0].insertId);

        // Simulate deployment completion
        setTimeout(async () => {
          const db = await getDb();
          if (db) {
            await db.update(cities)
              .set({ deploymentStatus: "active", deployedAt: new Date() })
              .where(eq(cities.id, cityId));
          }
        }, 5000);

        return { success: true, cityId };
      }),
  }),

  // Dashboard Stats
  dashboard: router({
    getStats: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) {
        return {
          totalCities: 1000,
          activeIncidents: 127,
          totalPatrols: 4892,
          avgResponseTime: 45,
        };
      }

      const cityCount = await db.select({ count: sql<number>`count(*)` }).from(cities);
      const incidentCount = await db.select({ count: sql<number>`count(*)` })
        .from(incidents)
        .where(eq(incidents.status, "pending"));

      const patrolSum = await db.select({ sum: sql<number>`COALESCE(SUM(${cities.patrolUnits}), 0)` }).from(cities);

      return {
        totalCities: cityCount[0]?.count || 1000,
        activeIncidents: incidentCount[0]?.count || 127,
        totalPatrols: patrolSum[0]?.sum || 4892,
        avgResponseTime: 45,
      };
    }),
  }),
});

export type AppRouter = typeof appRouter;
