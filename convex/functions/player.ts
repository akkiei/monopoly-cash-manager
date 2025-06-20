import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { query } from "../_generated/server";

export const getPlayersInLobby = query({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("players")
      .withIndex("by_gameId", (q) =>
        q.eq("gameId", args.gameId).eq("isActive", true)
      )
      .collect();
  },
});

export const getPlayersInGame = query({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("players")
      .withIndex("by_gameId", (q) =>
        q.eq("gameId", args.gameId).eq("isActive", true)
      )
      .order("desc")
      .collect();
  },
});

export const getPlayerData = query({
  args: {
    gameId: v.id("games"),
    playerId: v.id("players"),
  },
  handler: async (ctx, args) => {
    const player = await ctx.db.get(args.playerId);
    return player?.gameId === args.gameId ? player : null;
  },
});

export const joinGame = mutation({
  args: {
    name: v.string(),
    color: v.string(),
    uniqueGameId: v.string(),
  },
  handler: async (ctx, args) => {
    const game = await ctx.db
      .query("games")
      .withIndex("by_uniqueGameId", (q) =>
        q.eq("uniqueGameId", args.uniqueGameId)
      )
      .unique();
    if (!game) throw new Error("Game not found");

    const player = await ctx.db.insert("players", {
      gameId: game._id,
      name: args.name,
      color: args.color,
      isHost: false,
      isActive: true,
      isBanker: false,
      balance: game.startingMoney,
      createdAt: Date.now(),
    });

    const banker = await ctx.db
      .query("players")
      .withIndex("by_gameId_isBanker", (q) =>
        q.eq("gameId", game._id).eq("isBanker", true)
      )
      .unique();

    if (!player) throw new Error("Player not found");

    return {
      player,
      hostName: game.hostName,
      bank_id: banker?._id,
    };
  },
});

export const getById = query({
  args: {
    gameId: v.id("games"),
    playerId: v.id("players"),
  },
  handler: async (ctx, { gameId, playerId }) => {
    const player = await ctx.db.get(playerId);
    if (!player) return null;
    if (player.gameId !== gameId) return null;
    return player;
  },
});

export const getByIdActive = query({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    const game = await ctx.db.get(args.gameId);
    return game
      ? {
          isGameActive: game.hasStarted,
          uniqueGameId: game.uniqueGameId,
        }
      : null;
  },
});

export const listActive = query({
  args: { gameId: v.id("games") },
  handler: async (ctx, { gameId }) => {
    const now = Date.now();
    const players = await ctx.db
      .query("players")
      .withIndex("by_gameId", (q) => q.eq("gameId", gameId))
      .collect();

    return players.map((player) =>
      now - (player.lastSeen ?? 0) < 10000
        ? { ...player, isActive: true }
        : { ...player, isActive: false }
    );
  },
});

export const listPlayersForMoneyTransfer = query({
  args: { gameId: v.id("games") },
  handler: async (ctx, { gameId }) => {
    const now = Date.now();
    const players = await ctx.db
      .query("players")
      .withIndex("by_gameId", (q) => q.eq("gameId", gameId))
      .collect();

    return players;
  },
});

export const updateLastSeen = mutation({
  args: { playerId: v.id("players") },
  handler: async (ctx, { playerId }) => {
    await ctx.db.patch(playerId, {
      lastSeen: Date.now(),
    });
  },
});
