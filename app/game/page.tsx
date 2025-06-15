"use client"; // Add this line at the top

import React, { useState, useEffect, Suspense } from "react";
import HostUI from "./host";
import PlayerUI from "./player";
import { Heart } from "lucide-react";
import SendMoneyModal from "./sendMoneyModal";
import ViewTransactionsModal from "./viewTransactions";
import { useSearchParams } from "next/navigation";
import { getPlayerData, transferMoney } from "@/api/inGame";
import { getPlayersInGame } from "@/api/createGame";
import { createClient } from "@/utils/supabase/client";
import { IPlayer } from "../room/page";
import ViewHostTransactionsModal from "./viewHostTransactions";

const RoomPageContent: React.FC = () => {
  const searchParams = useSearchParams();
  const gameId = searchParams.get("gameId") || "";
  const hostName = searchParams.get("hostName");
  const currentPlayerName = searchParams.get("playerName");
  const playerId = searchParams.get("playerId") || "0";
  const bankId = searchParams.get("bankId") || "";

  const [isHost, setIsHost] = useState(null);
  const [players, setPlayers] = useState<IPlayer[]>([]);
  const [playerName] = useState(currentPlayerName);
  const [balance, setBalance] = useState<number>();
  const [showSendMoneyModal, setShowSendMoneyModal] = useState(false);
  const [showViewTransactionsModal, setShowViewTransactionsModal] =
    useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [channel, setChannel] = useState<any>(null);

  const checkIfUserIsHost = async (gameId: number, playerId: number) => {
    const result = await getPlayerData(gameId, playerId);
    setIsHost(result?.is_host || false);
  };

  const updateCashBalance = async (gameId: number, playerId: number) => {
    const playerData = await getPlayerData(gameId, playerId);
    setBalance(playerData?.balance || 0);
  };

  useEffect(() => {
    if (gameId && playerId) {
      updateCashBalance(parseInt(gameId), parseInt(playerId));
    }
  }, [gameId, playerId]);

  useEffect(() => {
    const subscribeToCashStatus = async () => {
      if (channel || !gameId || !playerId) return;

      const supabase = createClient();

      console.log("Subscribing to player-cash-status channel...");
      const newChannel = supabase
        .channel("player-cash-status")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "player",
            filter: `id=eq.${playerId}`,
          },
          (player: any) => {
            console.log("Player cash status updated:", player.new);
            setBalance(player.new?.balance || 0);
            fetchPlayers(parseInt(gameId));
          }
        )
        .subscribe((status: string, err: any) => {
          if (status === "SUBSCRIBED") {
            console.log("Subscription successful");
          } else {
            if (err) console.error("Subscription error:", err);
          }
        });

      setChannel(newChannel); // Store the channel instance
    };

    subscribeToCashStatus();

    return () => {
      if (channel) {
        console.log("Removing Supabase channel...");
        channel.unsubscribe();
      }
    };
  }, [gameId, playerId, channel]);

  const fetchPlayers = async (gameId: number) => {
    const result = await getPlayersInGame(gameId);
    console.log("result of fetch players", result);
    setPlayers(result);
  };

  useEffect(() => {
    if (gameId && playerId) {
      checkIfUserIsHost(parseInt(gameId), parseInt(playerId));
    }
  }, [gameId, playerId]);

  useEffect(() => {
    if (gameId) fetchPlayers(parseInt(gameId));
  }, [gameId]);

  const handleViewTransactions = (trx: any) => {
    setShowViewTransactionsModal(true);
    setTransactions(trx);
  };

  const handleSend =
    (
      sender: number | null,
      recipient: number,
      amount: number,
      description?: string
    ) =>
    async () => {
      if (!gameId || !recipient || !sender || amount <= 0) {
        setSnackbarMessage("Invalid transfer details");
        setTimeout(() => setSnackbarMessage(""), 3000);
        return;
      }
      try {
        await transferMoney(
          parseInt(gameId),
          recipient,
          sender,
          amount,
          description
        );
        const recipientName = players.find((p) => p.id === recipient)?.name;
        if (sender === parseInt(bankId)) {
          if (recipient === parseInt(playerId))
            updateCashBalance(parseInt(gameId), parseInt(playerId));
        } else updateCashBalance(parseInt(gameId), sender);
        if (sender === parseInt(bankId)) {
          setSnackbarMessage(`$${amount} sent to ${recipientName} from BANK`);
        } else setSnackbarMessage(`$${amount} sent to ${recipientName}`);

        setTimeout(() => setSnackbarMessage(""), 5000);
      } catch (error: any) {
        console.log("ERROR IN CASH TRANSFER", error);

        setSnackbarMessage(error);
      }
    };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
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
          bankId={parseInt(bankId)}
          senderName={playerName}
          senderId={parseInt(playerId ?? "0")}
          players={players}
          onClose={() => setShowSendMoneyModal(false)}
          onSend={(sender, recipient, amount, description) =>
            handleSend(sender, recipient, amount, description)()
          }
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
          className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white py-2 px-4 rounded-md shadow-lg"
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
