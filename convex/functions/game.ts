import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { query } from "../_generated/server";

export const getGameByRoomId = query({
  args: { uniqueGameId: v.string() },
  handler: async (ctx, args) => {
    const game = await ctx.db
      .query("games")
      .withIndex("by_uniqueGameId", (q) =>
        q.eq("uniqueGameId", args.uniqueGameId)
      )
      .unique();
    if (!game) throw new Error("Game not found");
    return game;
  },
});

export const getPlayersByGameId = query({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("players")
      .withIndex("by_gameId", (q) => q.eq("gameId", args.gameId))
      .filter((q) => q.eq(q.field("isActive"), true))
      .collect();
  },
});

export const getGameStatus = query({
  args: { gameId: v.id("games") },

  handler: async (ctx, args) => {
    const game = await ctx.db.get(args.gameId);
    if (!game) console.error("Game not found");
    return game?.hasEnded;
  },
});
export const endGame = mutation({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.gameId, { hasEnded: true });
    return true;
  },
});

export const getGameByUniqueId = query({
  args: { uniqueGameId: v.string() },
  handler: async (ctx, args) => {
    const game = await ctx.db
      .query("games")
      .withIndex("by_uniqueGameId", (q) =>
        q.eq("uniqueGameId", args.uniqueGameId)
      )
      .unique();
    return game;
  },
});

export const getGameById = query({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    const game = await ctx.db.get(args.gameId);
    if (!game) throw new Error("Game not found");
    return game;
  },
});

export const updateGameStatus = mutation({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.gameId, { hasStarted: true });
    return true;
  },
});

export const markAsSeen = mutation({
  args: { transactionId: v.id("transactions") },
  handler: async (ctx, { transactionId }) => {
    await ctx.db.patch(transactionId, {
      isSeen: true,
    });
  },
});

export const deleteGame = mutation({
  args: { gameId: v.id("games") },
  handler: async (ctx, { gameId }) => {
    // Delete related players
    const players = await ctx.db
      .query("players")
      .withIndex("by_gameId", (q) => q.eq("gameId", gameId))
      .collect();

    if (players.length === 0) return;
    for (const player of players) {
      if (player._id) await ctx.db.delete(player._id);
    }

    // Delete related transactions
    const transactions = await ctx.db
      .query("transactions")
      .withIndex("by_gameId", (q) => q.eq("gameId", gameId))
      .collect();

    for (const transaction of transactions) {
      if (transaction._id) await ctx.db.delete(transaction._id);
    }

    await ctx.db.delete(gameId);
  },
});

export const kickPlayer = mutation({
  args: { playerId: v.id("players") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.playerId);
  },
});
