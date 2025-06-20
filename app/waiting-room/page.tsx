"use client";

import React, { useEffect, useState, Suspense } from "react";
import { Clock } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

const WaitingRoomContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const gameId = searchParams.get("gameId") ?? "";
  const hostName = searchParams.get("hostName") ?? "HostName";
  const startingCash = searchParams.get("startingCash");
  const playerName = searchParams.get("playerName");
  const playerId = searchParams.get("playerId");
  const bankId = searchParams.get("bankId");

  // Get game data from Convex
  const game = useQuery(
    api.functions.player.getByIdActive,
    gameId ? { gameId: gameId as Id<"games"> } : "skip"
  );
  const updateLastSeen = useMutation(api.functions.player.updateLastSeen);

  const routeToGame = () => {
    router.push(
      `/game?gameId=${gameId}&hostName=${hostName}&startingCash=${startingCash}&playerName=${playerName}&playerId=${playerId}&bankId=${bankId}`
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      updateLastSeen({ playerId: playerId! as Id<"players"> });
    }, 5000);

    return () => clearInterval(interval);
  }, [updateLastSeen, playerId]);

  useEffect(() => {
    if (game?.isGameActive) {
      console.log("Game is active. Routing to /game...");
      routeToGame();
    }
  }, [game?.isGameActive]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col animate-gradient">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight tracking-wide">
            Game Code
            <span className="text-yellow-300">
              {" "}
              #{game?.uniqueGameId || "..."}
            </span>
          </h1>
          <h1 className="text-3xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight tracking-wide">
            Hosted By&nbsp;
            <span className="text-yellow-300 capitalize">{hostName}</span>
          </h1>
        </div>

        {/* Waiting Message */}
        <div className="w-full max-w-sm space-y6">
          <div className="flex items-center justify-center gap-3 bg-yellow-300 text-green-900 py-4 px-6 rounded-2xl text-lg font-semibold shadow-xl">
            <Clock size={20} />
            <span> Waiting for the game to start...</span>
          </div>
        </div>
      </div>

      {/* Footer */}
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
