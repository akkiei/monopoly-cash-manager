import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { query } from "../_generated/server";

export const transferMoney = mutation({
  args: {
    gameId: v.id("games"),
    fromPlayerId: v.id("players"),
    toPlayerId: v.id("players"),
    amount: v.number(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    if (args.amount <= 0) throw new Error("Amount must be positive");

    const from = await ctx.db.get(args.fromPlayerId);
    const to = await ctx.db.get(args.toPlayerId);

    if (!from || !to) throw new Error("Player not found");


    if (from && from?.balance < args.amount) {
      throw new Error("Insufficient funds. Try with lower amount.");
    }
    await ctx.db.insert("transactions", {
      gameId: args.gameId,
      fromPlayerId: args.fromPlayerId,
      toPlayerId: args.toPlayerId,
      amount: args.amount,
      description: args.description,
      createdAt: Date.now(),
      isSeen: false,
    });

    await ctx.db.patch(args.fromPlayerId, {
      balance: from.balance - args.amount,
    });
    await ctx.db.patch(args.toPlayerId, {
      balance: to.balance + args.amount,
    });
  },
});

export const getAllTransactions = query({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    const txns = await ctx.db
      .query("transactions")
      .withIndex("by_gameId", (q) => q.eq("gameId", args.gameId))
      .order("desc")
      .collect();

    return await Promise.all(
      txns.map(async (txn) => {
        const from = txn.fromPlayerId && (await ctx.db.get(txn.fromPlayerId));
        const to = txn.toPlayerId && (await ctx.db.get(txn.toPlayerId));
        return {
          ...txn,
          from_player_name: from?.name || "Unknown",
          to_player_name: to?.name || "Unknown",
        };
      })
    );
  },
});

export const getPlayerTransactions = query({
  args: {
    gameId: v.id("games"),
    playerId: v.id("players"),
    bankId: v.id("players"),
  },
  handler: async (ctx, args) => {
    const txns = await ctx.db
      .query("transactions")
      .withIndex("by_gameId", (q) => q.eq("gameId", args.gameId))
      .order("desc")
      .collect();

    return await Promise.all(
      txns
        .filter(
          (txn) =>
            [txn.fromPlayerId, txn.toPlayerId].includes(args.playerId) ||
            [txn.fromPlayerId, txn.toPlayerId].includes(args.bankId)
        )
        .map(async (txn) => {
          const from = txn.fromPlayerId && (await ctx.db.get(txn.fromPlayerId));
          const to = txn.toPlayerId && (await ctx.db.get(txn.toPlayerId));
          return {
            ...txn,
            from_player_name:
              from?.name ||
              (txn.fromPlayerId === args.bankId ? "Bank" : "Unknown"),
            to_player_name:
              to?.name || (txn.toPlayerId === args.bankId ? "Bank" : "Unknown"),
          };
        })
    );
  },
});

export const getPlayerTransactionsTicker = query({
  args: {
    gameId: v.id("games"),
    playerId: v.id("players"),
    bankId: v.id("players"),
  },
  handler: async (ctx, args) => {
    const txns = await ctx.db
      .query("transactions")
      .withIndex("by_gameId", (q) => q.eq("gameId", args.gameId))
      .filter((q) => q.eq(q.field("isSeen"), false))
      .order("asc")
      .collect();

    return await Promise.all(
      txns.map(async (txn) => {
        const from = txn.fromPlayerId && (await ctx.db.get(txn.fromPlayerId));
        const to = txn.toPlayerId && (await ctx.db.get(txn.toPlayerId));
        return {
          ...txn,
          from_player_name:
            from?.name ||
            (txn.fromPlayerId === args.bankId ? "Bank" : "Unknown"),
          to_player_name:
            to?.name || (txn.toPlayerId === args.bankId ? "Bank" : "Unknown"),
        };
      })
    );
  },
});
