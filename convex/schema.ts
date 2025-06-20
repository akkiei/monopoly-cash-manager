import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  games: defineTable({
    hostName: v.string(),
    startingMoney: v.number(),
    uniqueGameId: v.string(),
    isActive: v.boolean(),
    hasStarted: v.boolean(),
    createdAt: v.number(),
    hasEnded: v.optional(v.boolean()),
  }).index("by_uniqueGameId", ["uniqueGameId"]),

  players: defineTable({
    gameId: v.id("games"),
    name: v.string(),
    color: v.string(),
    balance: v.number(),
    isHost: v.boolean(),
    isActive: v.boolean(),
    isBanker: v.optional(v.boolean()),
    createdAt: v.number(),
    lastSeen: v.optional(v.number()),
  })
    .index("by_gameId", ["gameId", "isActive"])
    .index("by_gameId_isBanker", ["gameId", "isBanker"]),

  transactions: defineTable({
    gameId: v.id("games"),
    fromPlayerId: v.optional(v.id("players")),
    toPlayerId: v.optional(v.id("players")),
    amount: v.number(),
    description: v.optional(v.string()),
    createdAt: v.number(),
    isSeen: v.optional(v.boolean()),
  }).index("by_gameId", ["gameId"]),
});
