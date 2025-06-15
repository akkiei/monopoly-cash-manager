"use client";

import React, { useEffect, useState } from "react";
import SendMoneyButton from "@/components/game/sendMoney";
import ViewTransactionsButton from "@/components/game/listTransactions";
import { Heart } from "lucide-react";
import { getPlayerTransactions } from "@/api/inGame";

interface PlayerUIProps {
  bankId: string;
  hostName: string | null;
  gameId: string | null;
  playerId: string | null;
  playerName: string | null;
  balance: number | undefined;
  onViewTransactions: (trx: any) => void;
  setShowModal: (show: boolean) => void;
  setShowViewTransactionsModal: (show: boolean) => void;
}

const PlayerPage: React.FC<PlayerUIProps> = ({
  bankId,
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
    console.log("Send Money button clicked");
  };

  useEffect(() => {
    setCurrentBalance(balance);
  }, [balance]);

  const getTransactions = async () => {
    if (gameId && playerId) {
      const transactions = await getPlayerTransactions(
        parseInt(gameId),
        parseInt(playerId),
        parseInt(bankId)
      );
      if (transactions) {
        console.log("Transactions fetched successfully:", transactions);
        return transactions;
      } else {
        console.error("Failed to fetch transactions");
        return [];
      }
    }
  };

  const handleViewTransactions = async () => {
    setShowViewTransactionsModal(true);
    const transactions = await getTransactions();
    onViewTransactions(transactions);
    console.log("View Transactions button clicked");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex flex-col items-center px-6 pt-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight px-4">
            Welcome,
            <span className="text-yellow-400 capitalize">
              {" "}
              {currentPlayerName}
            </span>
            !
          </h1>
          <h2 className="text-lg md:text-2xl font-medium text-green-100">
            Hosted by <span className="text-yellow-400">{hostName}</span>
          </h2>
          <h2 className="text-2xl md:text-3xl font-semibold text-green-100 mt-6">
            Your Balance:{" "}
            <span className="text-yellow-400">${currentBalance}</span>
          </h2>
        </div>
      </div>

      <div className="flex flex-col items-center w-full max-w-md space-y-6 px-6 mt-auto mb-32">
        <SendMoneyButton onClick={handleSendMoney} />
        <ViewTransactionsButton onClick={handleViewTransactions} />
      </div>
    </div>
  );
};

export default PlayerPage;
