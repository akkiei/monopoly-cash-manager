"use client"; // Add this line at the top

import React, { useEffect, useState, Suspense } from "react";
import { Heart, Clock, Users } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { getGameRoomById } from "@/api/createGame";

const WaitingRoomContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gameId = searchParams.get("gameId") || "";
  const hostName = searchParams.get("hostName") || "HostName";
  const startingCash = searchParams.get("startingCash");
  const playerName = searchParams.get("playerName");
  const playerId = searchParams.get("playerId");
  const bankId = searchParams.get("bankId");
  const [channel, setChannel] = useState<any>(null);
  const [gameCode, setGameCode] = useState("");

  const routeToGame = () => {
    console.log("Routing to game with ID:", gameId);
    router.push(
      "/game?gameId=" +
        gameId +
        "&hostName=" +
        hostName +
        "&startingCash=" +
        startingCash +
        "&playerName=" +
        playerName +
        "&playerId=" +
        playerId +
        "&bankId=" +
        bankId
    );
  };

  useEffect(() => {
    const subscribeToGameStatus = async () => {
      if (channel || !gameId) return; // Prevent multiple subscriptions

      const supabase = createClient();

      console.log("Subscribing to game-status channel...", gameId);
      const newChannel = supabase
        .channel("game-status")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "game",
            filter: `id=eq.${parseInt(gameId)}`,
          },
          (game: any) => {
            console.log("Game status changed:", game);
            if (game.new && game.new?.is_game_active) {
              console.log("Game has started, redirecting to game page...");
              routeToGame();
            } else {
              console.log("Game is still in waiting room.", game.new);
            }
          }
        )
        .subscribe((status: string, err: any) => {
          if (status === "SUBSCRIBED") {
            console.log("game-status Subscription successful");
          } else {
            if (err) console.error("game-status Subscription error:", err);
          }
        });

      setChannel(newChannel); // Store the channel instance
    };

    subscribeToGameStatus();

    return () => {
      if (channel) {
        console.log("Removing Supabase channel...");
        channel.unsubscribe();
      }
    };
  }, [gameId, channel]);

  const checkGameStatus = async (gameId: string) => {
    const result = await getGameRoomById(gameId);
    setGameCode(result.unique_game_id);
    if (result.is_game_active) {
      console.log("Game has started, redirecting to game page...");
      routeToGame();
    }
    console.log("Game is still in waiting room.", result);
  };

  useEffect(() => {
    if (gameId) {
      checkGameStatus(gameId);
    }
  }, [gameId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col animate-gradient">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight tracking-wide">
            Server Code
            <span className="text-yellow-300">&nbsp;#{gameCode}</span>
          </h1>
          <h1 className="text-3xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight tracking-wide">
            Hosted By &nbsp;
            <span className="text-yellow-300 capitalize">{hostName}</span>
          </h1>
        </div>

        {/* Waiting Message */}
        <div className="w-full max-w-sm space-y6">
          {/* <div className="flex items-center justify-center gap-3 bg-white text-green-800 py-4 px-6 rounded-2xl text-lg font-semibold shadow-xl">
            <Clock size={24} />
            <span> Waiting for the game to start...</span>
          </div> */}
          <div className="flex items-center justify-center gap-3 bg-yellow-300 text-green-900 py-4 px-6 rounded-2xl text-lg font-semibold shadow-xl">
            <Clock size={20} />
            <span> Waiting for the game to start...</span>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="text-center py-6 px-6">
        <div className="flex items-center justify-center gap-2 text-green-200">
          <span>Made with ❤️</span>
          <span>
            by <span className="font-semibold text-white">Akkiei</span>
          </span>
        </div>
      </footer>
    </div>
  );
};

const WaitingRoom: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <WaitingRoomContent />
    </Suspense>
  );
};

export default WaitingRoom;
