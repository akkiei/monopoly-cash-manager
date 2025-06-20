"use client";

import React, { useState, useEffect, Suspense } from "react";
import HostUI from "./host";
import PlayerUI from "./player";
import { Heart } from "lucide-react";
import SendMoneyModal from "./sendMoneyModal";
import ViewTransactionsModal from "./viewTransactions";
import { useSearchParams } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import ViewHostTransactionsModal from "./viewHostTransactions";
import { Id } from "@/convex/_generated/dataModel";
import EndGamePage from "../end-game/page";

const RoomPageContent: React.FC = () => {
  const searchParams = useSearchParams();
  const gameId = searchParams.get("gameId") || "";
  const hostName = searchParams.get("hostName");
  const currentPlayerName = searchParams.get("playerName");
  const playerId = searchParams.get("playerId") || "0";
  const bankId = searchParams.get("bankId") || "";

  const [isHost, setIsHost] = useState<boolean | null>(null);
  const [players, setPlayers] = useState<any[]>([]);
  const [playerName] = useState(currentPlayerName);
  const [balance, setBalance] = useState<number>();
  const [showSendMoneyModal, setShowSendMoneyModal] = useState(false);
  const [showViewTransactionsModal, setShowViewTransactionsModal] =
    useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [transactions, setTransactions] = useState<any[]>([]);
  const [gameStatus, setGameStatus] = useState(false);
  const transferMoney = useMutation(api.functions.transactions.transferMoney);
  const getPlayer = useQuery(api.functions.player.getById, {
    gameId: gameId as Id<"games">,
    playerId: playerId as Id<"players">,
  });
  const allPlayers = useQuery(
    api.functions.player.listPlayersForMoneyTransfer,
    {
      gameId: gameId as Id<"games">,
    }
  );
  const endGameStatus = useQuery(api.functions.game.getGameStatus, {
    gameId: gameId as Id<"games">,
  });

  useEffect(() => {
    if (getPlayer?.isHost !== undefined) setIsHost(getPlayer.isHost);
    if (getPlayer?.balance !== undefined) setBalance(getPlayer.balance);
    if (endGameStatus === true) setGameStatus(true);
  }, [getPlayer]);

  useEffect(() => {
    if (allPlayers) setPlayers(allPlayers);
  }, [allPlayers]);

  const handleSend =
    (
      sender: Id<"players">,
      recipient: Id<"players">,
      amount: number,
      description?: string
    ) =>
    async () => {
      if (!gameId || !recipient || !sender || amount <= 0) {
        setSnackbarMessage("Invalid transfer details");
        setTimeout(() => setSnackbarMessage(""), 3000);
        return;
      }
      if (balance && amount > balance && sender !== bankId) {
        setSnackbarMessage("Insufficient balance");
        setTimeout(() => setSnackbarMessage(""), 3000);
        return;
      }
      try {
        await transferMoney({
          gameId: gameId as Id<"games">,
          toPlayerId: recipient,
          fromPlayerId: sender,
          amount,
          description,
        });

        setSnackbarMessage(`$${amount} sent successfully !`);
        setTimeout(() => setSnackbarMessage(""), 5000);
      } catch (error: any) {
        console.log("ERROR IN CASH TRANSFER", error);
        setSnackbarMessage(error.message);
      }
    };

  function handleViewTransactions(trx: any): void {
    setShowViewTransactionsModal(true);
    setTransactions(trx);
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      {gameStatus === false ? (
        <>
          {isHost === true ? (
            <HostUI
              bankId={bankId}
              gameId={gameId}
              playerName={playerName || ""}
              balance={balance}
              onViewTransactions={handleViewTransactions}
              setShowModal={setShowSendMoneyModal}
              setShowViewTransactionsModal={setShowViewTransactionsModal}
            />
          ) : isHost === false ? (
            <PlayerUI
              bankId={bankId}
              hostName={hostName}
              gameId={gameId}
              playerId={playerId}
              playerName={playerName}
              balance={balance}
              onViewTransactions={handleViewTransactions}
              setShowModal={setShowSendMoneyModal}
              setShowViewTransactionsModal={setShowViewTransactionsModal}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full">
              <h1 className="text-4xl font-bold text-white mb-4">Loading...</h1>
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white"></div>
            </div>
          )}

          {showSendMoneyModal && (
            <SendMoneyModal
              isHost={isHost}
              bankId={bankId as Id<"players">}
              senderName={playerName}
              senderId={playerId as Id<"players">}
              players={players}
              onClose={() => setShowSendMoneyModal(false)}
              onSend={(
                sender: Id<"players">,
                recipient: Id<"players">,
                amount,
                description
              ) => handleSend(sender, recipient, amount, description)()}
            />
          )}

          {showViewTransactionsModal && (
            <ViewHostTransactionsModal
              transactions={transactions}
              onClose={() => setShowViewTransactionsModal(false)}
              currentPlayerId={parseInt(playerId ?? "0")}
            />
          )}

          {snackbarMessage && (
            <div
              className="fixed bottom-2 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-md text-bold py-2 px-4 rounded-md shadow-lg capitalize"
              style={{ width: "90vw", textAlign: "center" }}
            >
              {snackbarMessage}
            </div>
          )}
          <footer className="text-center py-6 px-6">
            <div className="flex items-center justify-center gap-2 text-green-200">
              <span>Made with</span>
              <Heart size={16} className="text-red-400 fill-current" />
              <span>
                by <span className="font-semibold text-white">Akkiei</span>
              </span>
            </div>
          </footer>
        </>
      ) : (
        <EndGamePage />
      )}
    </div>
  );
};

const RoomPage: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RoomPageContent />
    </Suspense>
  );
};

export default RoomPage;
