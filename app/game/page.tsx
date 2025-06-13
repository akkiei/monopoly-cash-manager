// monopoly-cash-manager/app/room/page.tsx
"use client"; // Add this line at the top

import React, { useState, useEffect, use } from "react";
import HostUI from "./host";
import PlayerUI from "./player";
import { Heart } from "lucide-react";
import SendMoneyModal from "./sendMoneyModal";
import ViewTransactionsModal from "./viewTransactions";
import { useRouter, useSearchParams } from "next/navigation";
import { getPlayerData, transferMoney } from "@/api/inGame";
import { getPlayersInGame, getPlayersInLobby } from "@/api/createGame";
import { IPlayer } from "../room/page";
import { createClient } from "@/utils/supabase/client";

const RoomPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gameId = searchParams.get("gameId"); // ;
  const hostName = searchParams.get("hostName") || "HostName";
  const startingCash = searchParams.get("startingCash") || "0";
  const currentPlayerName = searchParams.get("playerName") || "Player1";
  const playerId = searchParams.get("playerId") || "1";

  const [isHost, setIsHost] = useState(false);
  const [players, setPlayers] = useState<IPlayer[] | undefined>();
  const [playerName] = useState(currentPlayerName);
  const [balance, setBalance] = useState<number>(parseInt(startingCash));

  const [showSendMoneyModal, setShowSendMoneyModal] = useState(false);
  const [showViewTransactionsModal, setShowViewTransactionsModal] =
    useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [transactions, setTransactions] = useState([]);

  const checkIfUserIsHost = async (gameId: number, playerId: number) => {
    // Check if the current user is the host
    const result = await getPlayerData(gameId, playerId);
    if (result && result.is_host) {
      setIsHost(true);
    } else {
      setIsHost(false);
    }
  };

  const updateCashBalance = async (gameId: number, playerId: number) => {
    // Fetch the player's data to get the current balance
    const playerData = await getPlayerData(gameId, playerId);
    if (playerData) {
      setBalance(playerData.balance);
    } else {
      console.error("Error fetching player data");
    }
  };

  useEffect(() => {
    if (gameId && playerId) {
      updateCashBalance(parseInt(gameId), parseInt(playerId));
    }
  }, [gameId, playerId]);

  useEffect(() => {
    const checkCashStatus = async () => {
      let channel: any;
      const supabase = createClient();

      if (gameId) {
        console.log("Subscribing to player-cash-status channel...", playerId);
        channel = supabase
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
              console.log("checkCashStatus changed:", player);
              if (player.new && player.new?.balance === 0) {
                console.log("Player has no cash left.");
              } else {
                console.log("Player cash status updated:", player.new);
                setBalance(player.new.balance);
              }
            }
          )
          .subscribe((status: string, err: any) => {
            if (status === "SUBSCRIBED") {
              console.log("checkCashStatus Subscription successful");
            } else {
              console.error("checkCashStatus Subscription error:", err);
            }
          });

        console.log(
          "Subscription for checkCashStatus channel initialized:",
          channel
        );
      }
      return () => {
        if (channel) {
          console.log("Removing Supabase channel...");
          supabase.removeChannel(channel);
        }
      };
    };

    checkCashStatus();
  }, []);

  const fetchPlayers = async (gameId: number) => {
    // Fetch players in the game
    const result = await getPlayersInGame(gameId);
    if (result) {
      setPlayers(result);
    } else {
      console.error("Error fetching players data");
    }
  };

  useEffect(() => {
    // Fetch the isHost value from the database and set it
    console.log("Checking if user is host...", gameId, playerId);
    if (!gameId || !playerId) {
      console.error("Game ID or Player ID is missing");
      return;
    }
    checkIfUserIsHost(parseInt(gameId), parseInt(playerId));
    fetchPlayers(parseInt(gameId));
  }, [gameId, playerId]);

  const handleSendMoney = () => {
    setShowSendMoneyModal(true);
  };

  const handleViewTransactions = (trx: any) => {
    setShowViewTransactionsModal(true);
    setTransactions(trx);
  };

  const handleSend =
    (sender: number, recipient: number, amount: number, description?: string) =>
    async () => {
      console.log("Sending money to:", recipient);
      console.log("Amount:", amount);
      console.log("Description:", description);
      if (!gameId || !recipient || !sender || amount <= 0) {
        setSnackbarMessage("Invalid transfer details");
        setTimeout(() => setSnackbarMessage(""), 3000); // Hide snackbar after 3 seconds
        return;
      }
      const response = await transferMoney(
        parseInt(gameId),
        recipient,
        sender,
        amount,
        description
      );
      console.log("Transfer response:", response);
      setSnackbarMessage("Money sent!");
      setTimeout(() => setSnackbarMessage(""), 3000); // Hide snackbar after 3 seconds
    };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      {isHost ? (
        <HostUI
          gameId={gameId}
          balance={balance}
          // onSendMoney={handleSendMoney}
          onViewTransactions={handleViewTransactions}
          setShowModal={setShowSendMoneyModal}
          setShowViewTransactionsModal={setShowViewTransactionsModal}
        />
      ) : (
        <PlayerUI
          gameId={gameId}
          playerId={playerId}
          playerName={playerName}
          balance={balance}
          // onSendMoney={handleSendMoney}
          onViewTransactions={handleViewTransactions}
          setShowModal={setShowSendMoneyModal}
          setShowViewTransactionsModal={setShowViewTransactionsModal}
        />
      )}

      {showSendMoneyModal && (
        <SendMoneyModal
          senderName={playerName}
          senderId={parseInt(playerId)}
          players={players}
          onClose={() => setShowSendMoneyModal(false)}
          onSend={
            (sender, recipient, amount, description) =>
              handleSend(sender, recipient, amount, description)() // Invoke the higher-order function
          }
        />
      )}

      {showViewTransactionsModal && (
        <ViewTransactionsModal
          transactions={transactions}
          onClose={() => setShowViewTransactionsModal(false)}
          currentPlayerId={parseInt(playerId)}
        />
      )}

      {snackbarMessage && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white py-2 px-4 rounded-md shadow-lg">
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

export default RoomPage;
