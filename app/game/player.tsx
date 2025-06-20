"use client";

import React, { useEffect, useState } from "react";
import SendMoneyButton from "@/components/game/sendMoney";
import ViewTransactionsButton from "@/components/game/listTransactions";
import { Heart } from "lucide-react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import PlayerList from "@/components/game/playerList";
import LiveTransactionFeed from "@/components/game/liveFeedForPlayers";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
  const [gameStatus, setGameStatus] = useState(false);
  const [currentPlayerName] = useState(playerName ?? "Player1");
  const [currentBalance, setCurrentBalance] = useState(balance);
  const updateLastSeen = useMutation(api.functions.player.updateLastSeen);

  useEffect(() => {
    setCurrentBalance(balance);
  }, [balance]);

  useEffect(() => {
    const interval = setInterval(() => {
      updateLastSeen({ playerId: playerId! as Id<"players"> });
    }, 5000);

    return () => clearInterval(interval);
  }, [updateLastSeen, playerId]);

  const transactions = useQuery(
    api.functions.transactions.getPlayerTransactions,
    {
      gameId: gameId! as Id<"games">,
      playerId: playerId! as Id<"players">,
      bankId: bankId! as Id<"players">,
    }
  );

  const liveGameStatus = useQuery(api.functions.game.getGameStatus, {
    gameId: gameId! as Id<"games">,
  });

  const endGameStatus = useMutation(api.functions.game.endGame);

  // route to end-game once game status is to end game
  const handleEndGame = () => {
    if (liveGameStatus === true)
      router.push(`/end-game?gameId=${gameId}&bankId=${bankId}`);
  };

  const handleSendMoney = () => {
    setShowModal(true);
  };

  const handleViewTransactions = async () => {
    if (transactions) {
      setShowViewTransactionsModal(true);
      onViewTransactions(transactions);
    }
  };

  useEffect(() => {
    if (liveGameStatus === true) {
      handleEndGame();
    }
    setGameStatus(liveGameStatus ?? false);
  }, [liveGameStatus]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex flex-col items-center px-6 pt-12 mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight px-4">
            Welcome,{" "}
            <span className="text-yellow-400 capitalize">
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
          {/* <PlayerList gameId={gameId} bankId={bankId} /> */}
          <LiveTransactionFeed
            gameId={gameId as Id<"games">}
            playerId={playerId as Id<"players">}
            bankId={bankId as Id<"players">}
          />
        </div>
      </div>

      <div className="flex flex-col items-center w-full max-w-lg space-y-6 px-6 mt-auto mb-224 mx-auto">
        {" "}
        <SendMoneyButton onClick={handleSendMoney} />
        <ViewTransactionsButton onClick={handleViewTransactions} />
      </div>
    </div>
  );
};

export default PlayerPage;
