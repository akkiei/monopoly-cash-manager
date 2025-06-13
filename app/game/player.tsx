// monopoly-cash-manager/app/player/page.tsx
"use client"; // Add this line at the top

import React, { useEffect, useState } from "react";
import SendMoneyButton from "@/components/game/sendMoney";
import ViewTransactionsButton from "@/components/game/listTransactions";
import { Heart } from "lucide-react";
import { getPlayerTransactions } from "@/api/inGame";

interface PlayerUIProps {
  hostName: string | null;
  gameId: string | null;
  playerId: string | null;
  playerName: string | null;
  balance: number | undefined;
  // onSendMoney: () => void;
  onViewTransactions: (trx: any) => void;
  setShowModal: (show: boolean) => void;
  setShowViewTransactionsModal: (show: boolean) => void;
}
const PlayerPage: React.FC<PlayerUIProps> = ({
  hostName,
  gameId,
  playerId,
  playerName,
  balance,
  onViewTransactions,
  setShowModal,
  setShowViewTransactionsModal,
}) => {
  const [currentPlayerName] = useState(playerName ?? "Player1");
  const [currentBalance, setCurrentBalance] = useState(balance);

  const handleSendMoney = () => {
    setShowModal(true);
    // Handle send money logic here
    console.log("Send Money button clicked");
    // setShowModal(false);
  };

  useEffect(() => {
    // Update the current balance whenever the balance prop changes
    setCurrentBalance(balance);
  }, [balance]);

  const getTransactions = async () => {
    if (gameId && playerId) {
      const transactions = await getPlayerTransactions(
        parseInt(gameId),
        parseInt(playerId)
      );
      if (transactions) {
        console.log("Transactions fetched successfully:", transactions);
        return transactions;
      } else {
        console.error("Failed to fetch transactions");
        return []; // Return an empty array if no transactions found
      }
    }
  };

  const handleViewTransactions = async () => {
    setShowViewTransactionsModal(true);
    const transactions = await getTransactions();
    onViewTransactions(transactions);
    // Handle view transactions logic here
    console.log("View Transactions button clicked");
    // setShowViewTransactionsModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight capitalize">
            {currentPlayerName}
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-green-100">
            Host: {hostName}
          </h2>
          <h2 className="text-xl md:text-2xl font-semibold text-green-100">
            Balance: ${currentBalance}
          </h2>
        </div>

        <div className="w-full max-w-sm space-y-4">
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

export default PlayerPage;
