import { mutation } from "../_generated/server";
import { v } from "convex/values";

export const generateRandomAlphanumeric = () => {
  return Math.random().toString(36).toUpperCase().slice(2, 6);
};

export const createGame = mutation({
  args: {
    hostName: v.string(),
    startingMoney: v.number(),
  },
  handler: async (ctx, args) => {
    const uniqueGameId = generateRandomAlphanumeric();

    const gameId = await ctx.db.insert("games", {
      hostName: args.hostName,
      startingMoney: args.startingMoney,
      uniqueGameId,
      isActive: true,
      hasStarted: false,
      createdAt: Date.now(),
      hasEnded: false,
    });

    const hostPlayer = await ctx.db.insert("players", {
      gameId,
      name: `${args.hostName} (Host)`,
      color: "red",
      balance: args.startingMoney,
      isHost: true,
      isActive: true,
      isBanker: false,
      createdAt: Date.now(),
    });

    const banker = await ctx.db.insert("players", {
      gameId,
      name: "Jethalal (Bank)",
      color: "black",
      balance: 30000,
      isHost: false,
      isActive: true,
      isBanker: true,
      createdAt: Date.now(),
    });

    return { gameId, player: hostPlayer, bank: banker, uniqueGameId };
  },
});
