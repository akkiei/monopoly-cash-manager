// convex/joinGame.ts
import { mutation, query } from "../_generated/server";
import { v } from "convex/values";
import { ALL_COLORS } from "../constants/ALL_COLORS";
export const join = mutation({
  args: {
    name: v.string(),
    color: v.string(),
    gameCode: v.string(),
  },
  handler: async (ctx, { name, color, gameCode }) => {
    const game = await ctx.db
      .query("games")
      .withIndex("by_uniqueGameId", (q) => q.eq("uniqueGameId", gameCode))
      .first();

    if (!game) throw new Error("invalid game code error");

    const existingPlayer = await ctx.db
      .query("players")
      .withIndex("by_gameId", (q) => q.eq("gameId", game._id))
      .collect();

    const nameExists = existingPlayer.some(
      (p) => p.name.toLowerCase() === name.toLowerCase()
    );
    if (nameExists) {
      throw new Error("username error");
    }

    const colorExists = existingPlayer.some(
      (p) => p.color.toLowerCase() === color.toLowerCase()
    );
    if (colorExists) {
      throw new Error("color error");
    }

    const bankPlayer = existingPlayer.find((p) => p.isBanker);

    const newPlayerId = await ctx.db.insert("players", {
      name,
      color,
      gameId: game._id,
      balance: game.startingMoney,
      isHost: false,
      isBanker: false,
      createdAt: Date.now(),
      isActive: true,
    });

    return {
      id: newPlayerId,
      game_id: game._id,
      hostName: game.hostName,
      balance: game.startingMoney,
      name,
      bank_id: bankPlayer?._id,
    };
  },
});

export const availableColors = query({
  args: { gameCode: v.string() },
  handler: async (ctx, args) => {
    const game = await ctx.db
      .query("games")
      .withIndex("by_uniqueGameId", (q) => q.eq("uniqueGameId", args.gameCode))
      .first();

    if (!game) return ALL_COLORS;

    const players = await ctx.db
      .query("players")
      .withIndex("by_gameId", (q) => q.eq("gameId", game._id))
      .collect();

    const colors: string[] = [];
    players
      .filter((p) => !p.isBanker)
      .sort((a, b) => b.balance - a.balance)
      .forEach((p) => {
        colors.push(p.color);
      });
    const availableColors = ALL_COLORS.filter(
      (color) => !colors.includes(color)
    );
    console.log("COLORS:: ", availableColors);

    return availableColors;
  },
});
