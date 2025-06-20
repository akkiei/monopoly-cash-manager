import { v } from "convex/values";
import { query } from "../_generated/server";

export const getGameResult = query({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    const players = await ctx.db
      .query("players")
      .withIndex("by_gameId", (q) =>
        q.eq("gameId", args.gameId).eq("isActive", true)
      )
      .collect();

    return players
      .filter((p) => !p.isBanker)
      .sort((a, b) => b.balance - a.balance)
      .map((p) => ({
        id: p._id,
        name: p.name,
        color: p.color,
        balance: p.balance,
      }));
  },
});
