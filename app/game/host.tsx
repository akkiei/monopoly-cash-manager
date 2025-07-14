"use client";

import React, { useEffect, useState } from "react";
import PlayerList from "@/components/game/playerList";
import SendMoneyButton from "@/components/game/sendMoney";
import ViewTransactionsButton from "@/components/game/listTransactions";
import EndgameButton from "@/components/game/endGameButton";
import { useRouter } from "next/navigation";
import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { Id } from "@/convex/_generated/dataModel";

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

  const [kickModalOpen, setKickModalOpen] = useState(false);
  const [playerToKick, setPlayerToKick] = useState<null | {
    id: Id<"players">;
    name: string;
  }>(null);

  const router = useRouter();

  const transactions = useQuery(api.functions.transactions.getAllTransactions, {
    gameId: gameId as Id<"games">,
  });
  const endGameStatus = useMutation(api.functions.game.endGame);

  const handleSendMoney = () => {
    setShowModal(true);
  };

  const handleEndGame = () => {
    setShowEndGameModal(true);
  };

  const confirmEndGame = async () => {
    setShowEndGameModal(false);
    await endGameStatus({ gameId: gameId as Id<"games"> });
    router.push(`/end-game?gameId=${gameId}&bankId=${bankId}`);
  };

  const handleViewTransactions = () => {
    if (transactions) {
      setShowViewTransactionsModal(true);
      onViewTransactions(transactions);
    }
  };
  const kickPlayer = useMutation(api.functions.game.kickPlayer);

  const handleKickPlayer = async (playerId: Id<"players">) => {
    try {
      await kickPlayer({ playerId });
    } catch (err) {
      alert("Failed to kick player.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
            Banker Dashboard
          </h1>
          <h2 className="text-md md:text-2xl font-semibold text-green-100">
            You are the host of this game
          </h2>
          <h2 className="text-xl md:text-2xl font-semibold text-yellow-400">
            Balance: ${balance.toLocaleString()}
          </h2>
        </div>

        <PlayerList
          gameId={gameId}
          bankId={bankId}
          onKickPlayer={(id, name) => {
            setPlayerToKick({ id, name });
            setKickModalOpen(true);
          }}
        />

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
                onClick={() => setShowEndGameModal(false)}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      {kickModalOpen && playerToKick && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-xs z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
            <h2 className="text-xl font-semibold text-gray-700 mb-4 capitalize">
              Remove {playerToKick.name}
            </h2>
            <p className="text-gray-700 mb-6">
              Are you sure you want to kick{" "}
              <span className="font-semibold">{playerToKick.name}</span> from
              the game?
            </p>
            <div className="flex justify-between">
              <button
                onClick={async () => {
                  await handleKickPlayer(playerToKick.id);
                  setKickModalOpen(false);
                  setPlayerToKick(null);
                }}
                className="bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
              >
                Kick
              </button>
              <button
                onClick={() => {
                  setKickModalOpen(false);
                  setPlayerToKick(null);
                }}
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
