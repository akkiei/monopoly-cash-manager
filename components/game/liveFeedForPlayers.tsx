"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LiveTransactionFeedProps {
  gameId: Id<"games">;
  playerId: Id<"players">;
  bankId: Id<"players">;
}

const AUTO_REMOVE_DELAY = 10000; // 10 seconds

interface TimestampedTx {
  tx: any;
  timestamp: number;
}

const LiveTransactionFeed: React.FC<LiveTransactionFeedProps> = ({
  gameId,
  playerId,
  bankId,
}) => {
  const transactions = useQuery(
    api.functions.transactions.getPlayerTransactionsTicker,
    { gameId, playerId, bankId }
  );

  const markAsSeen = useMutation(api.functions.game.markAsSeen);

  const [displayedTxs, setDisplayedTxs] = useState<TimestampedTx[]>([]);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!transactions) return;

    setDisplayedTxs((prev) => {
      const existingIds = new Set(prev.map((entry) => entry.tx._id));
      const newOnes: TimestampedTx[] = transactions
        .filter((tx) => !existingIds.has(tx._id))
        .map((tx) => ({
          tx,
          timestamp: Date.now(),
        }));

      return [...prev, ...newOnes].slice(-10);
    });
  }, [transactions]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayedTxs((prev) => {
        const now = Date.now();
        const keep: TimestampedTx[] = [];
        const remove: TimestampedTx[] = [];

        for (const tx of prev) {
          if (now - tx.timestamp >= AUTO_REMOVE_DELAY) {
            remove.push(tx);
          } else {
            keep.push(tx);
          }
        }

        remove.forEach((tx) => {
          markAsSeen({ transactionId: tx.tx._id }).catch(console.error);
        });

        return keep;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [markAsSeen]);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTo({
        top: feedRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [displayedTxs]);

  return (
    <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-4 mt-6 overflow-hidden mx-auto">
      <h2 className="text-lg font-bold text-gray-800 mb-3 text-center">
        💸 Live Game Feed
      </h2>
      <div
        ref={feedRef}
        className="h-64 overflow-y-auto space-y-2 px-1 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {displayedTxs.length > 0 ? (
            displayedTxs.map(({ tx }) => {
              const isSelfSender = tx.fromPlayerId === playerId;
              const isSelfReceiver = tx.toPlayerId === playerId;
              return (
                <motion.div
                  key={tx._id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  layout
                  className={`p-2 rounded-md text-sm shadow-sm ${
                    isSelfSender || isSelfReceiver
                      ? "bg-green-100"
                      : "bg-gray-100"
                  }`}
                >
                  <span className="font-semibold capitalize text-gray-800">
                    {isSelfSender ? "You" : tx.from_player_name}
                  </span>{" "}
                  sent{" "}
                  <span className="text-green-700 font-semibold">
                    ${tx.amount}
                  </span>{" "}
                  to{" "}
                  <span className="font-semibold capitalize text-gray-800">
                    {isSelfReceiver ? "You" : tx.to_player_name}
                  </span>
                </motion.div>
              );
            })
          ) : (
            <motion.p
              className="text-gray-500 text-sm text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              No new transactions yet.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LiveTransactionFeed;
