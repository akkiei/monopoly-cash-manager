"use client"; // Add this line at the top

import React, { useEffect } from "react";
import { Heart, Clock } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { IGameData } from "../room/page";
import { getGameRoomById } from "@/api/createGame";

const WaitingRoom: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gameId = searchParams.get("gameId") || "# _ _ _ "; 
  const hostName = searchParams.get("hostName") || "HostName";
  const startingCash = searchParams.get("startingCash");
  const playerName = searchParams.get("playerName");
  const playerId = searchParams.get("playerId");
  const routeToGame = () => {
    console.log("routing to game with ID:", gameId);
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
        playerId
    );
  };

  useEffect(() => {
    const checkGameStatus = async () => {
      let channel: any;
      const supabase = createClient();

      if (gameId) {
        console.log("Subscribing to game-status channel...", gameId);
        channel = supabase
          .channel("game-status")
          .on(
            "postgres_changes",
            {
              event: "*",
              schema: "public",
              table: "game",
              filter: `id=eq.${gameId}`,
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
              console.error("game-status Subscription error:", err);
            }
          });

        console.log(
          "Subscription for game-status channel initialized:",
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

    checkGameStatus();
  }, []);

  const checkGameStatus = async (gameId: string) => {
    const result = await getGameRoomById(gameId);
    if (result.is_game_active) {
      console.log("Game has started, redirecting to game page...");
      routeToGame();
    }
    console.log("Game is still in waiting room.", result);
  };

  useEffect(() => {
    checkGameStatus(gameId);
  }, [gameId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
            Game ID: {gameId}
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-green-100 capitalize">
            Host: {hostName}
          </h2>
        </div>

        <div className="w-full max-w-sm space-y-4">
          <div className="flex items-center justify-center gap-3 bg-white text-green-800 py-4 px-6 rounded-2xl text-lg font-semibold shadow-xl">
            <Clock size={24} />
            <span>Wait for the game to start</span>
          </div>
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

export default WaitingRoom;
