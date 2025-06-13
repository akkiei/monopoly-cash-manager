"use client";

import React, { useEffect, useState } from "react";
import PlayerList from "@/components/game/playerList";
import SendMoneyButton from "@/components/game/sendMoney";
import ViewTransactionsButton from "@/components/game/listTransactions";
import { Heart } from "lucide-react";
import { getAllTransactions } from "@/api/inGame";

interface HostUIProps {
  gameId: string;
  playerName: string;
  balance?: number;
  onViewTransactions: (trx: any) => void;
  setShowModal: (show: boolean) => void;
  setShowViewTransactionsModal: (show: boolean) => void;
}

const BankerPage: React.FC<HostUIProps> = ({
  gameId,
  playerName,
  balance = 0,
  onViewTransactions,
  setShowModal,
  setShowViewTransactionsModal,
}) => {
  // Convert gameId to number once and validate it
  const numericGameId = React.useMemo(() => {
    const parsed = parseInt(gameId);
    return !isNaN(parsed) ? parsed : null;
  }, [gameId]);

  const handleSendMoney = () => {
    setShowModal(true);
    console.log("Send Money button clicked");
  };

  const getTransactions = async () => {
    if (!numericGameId) {
      console.error("Invalid game ID for fetching transactions");
      return [];
    }

    try {
      const transactions = await getAllTransactions(numericGameId);
      if (transactions) {
        console.log("Transactions fetched successfully:", transactions);
        return transactions;
      } else {
        console.error("Failed to fetch transactions");
        return [];
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
      return [];
    }
  };

  const handleViewTransactions = async () => {
    setShowViewTransactionsModal(true);
    const transactions = await getTransactions();
    onViewTransactions(transactions);
    console.log("View Transactions button clicked");
  };

  // Debug logging
  useEffect(() => {
    console.log(
      "BankerPage - gameId:",
      gameId,
      "numericGameId:",
      numericGameId
    );
  }, [gameId, numericGameId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
            Banker Dashboard
          </h1>
          {playerName && (
            <h2 className="text-xl md:text-2xl font-semibold text-green-100">
              Host: {playerName}
            </h2>
          )}
          <h2 className="text-xl md:text-2xl font-semibold text-green-100">
            Balance: ${balance?.toLocaleString()}
          </h2>
          {!numericGameId && (
            <p className="text-red-300 mt-2">Invalid Game ID: {gameId}</p>
          )}
        </div>

        {/* Pass the validated numeric game ID */}
        <PlayerList gameId={numericGameId} />

        <div className="w-full max-w-md space-y-4 mt-8">
          <SendMoneyButton onClick={handleSendMoney} />
          <ViewTransactionsButton onClick={handleViewTransactions} />
        </div>
      </div>

      <footer className="text-center py-6 px-6">
        <div className="flex items-center justify-center gap-2 text-green-200">
          <span>Made with</span>
          <Heart size={16} className="text-red-400 fill-current" />
          <span>
            by <span className="font-semibold text-white">Akkiei</span>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default BankerPage;
