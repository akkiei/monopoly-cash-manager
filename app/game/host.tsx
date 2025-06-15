"use client";

import React, { useEffect, useState } from "react";
import PlayerList from "@/components/game/playerList";
import SendMoneyButton from "@/components/game/sendMoney";
import ViewTransactionsButton from "@/components/game/listTransactions";
import { getAllTransactions } from "@/api/inGame";
import EndgameButton from "@/components/game/endGameButton";
import { useRouter } from "next/navigation";

interface HostUIProps {
  bankId: string;
  gameId: string;
  playerName: string;
  balance?: number;
  onViewTransactions: (trx: any) => void;
  setShowModal: (show: boolean) => void;
  setShowViewTransactionsModal: (show: boolean) => void;
}

const BankerPage: React.FC<HostUIProps> = ({
  bankId,
  gameId,
  playerName,
  balance = 0,
  onViewTransactions,
  setShowModal,
  setShowViewTransactionsModal,
}) => {
  const [showEndGameModal, setShowEndGameModal] = useState(false);
  const router = useRouter();
  const numericGameId = React.useMemo(() => {
    const parsed = parseInt(gameId);
    return !isNaN(parsed) ? parsed : null;
  }, [gameId]);

  const handleSendMoney = () => {
    setShowModal(true);
    console.log("Send Money button clicked");
  };

  const handleEndGame = () => {
    setShowEndGameModal(true);
    console.log("End Game button clicked");
  };

  const confirmEndGame = () => {
    setShowEndGameModal(false);
    console.log("Game ended successfully");
    // Add logic to end the game here
    router.push('/end-game?gameId=' + gameId + '&bankId=' + bankId);
  };

  const cancelEndGame = () => {
    setShowEndGameModal(false);
    console.log("End Game canceled");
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
            <h2 className="text-md md:text-2xl font-semibold text-green-100">
              You are the host of this game
            </h2>
          )}
          <h2 className="text-xl md:text-2xl font-semibold text-yellow-400">
            Balance: ${balance?.toLocaleString()}
          </h2>
          {!numericGameId && (
            <p className="text-red-300 mt-2">Invalid Game ID: {gameId}</p>
          )}
        </div>

        {/* Pass the validated numeric game ID */}
        <PlayerList gameId={numericGameId} bankId={parseInt(bankId)} />

        <div className="w-full max-w-md space-y-4 mt-8">
          <SendMoneyButton onClick={handleSendMoney} />
          <ViewTransactionsButton onClick={handleViewTransactions} />
          <EndgameButton onClick={handleEndGame} />
        </div>
      </div>

      {showEndGameModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-opacity-100 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Confirm End Game
            </h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to end the game? This action cannot be
              undone.
            </p>
            <div className="flex justify-between">
              <button
                onClick={confirmEndGame}
                className="bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
              >
                End Game
              </button>
              <button
                onClick={cancelEndGame}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BankerPage;
