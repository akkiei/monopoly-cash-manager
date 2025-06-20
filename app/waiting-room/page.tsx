"use client";

import React, { useEffect, useState, Suspense } from "react";
import { Clock, Copy } from "lucide-react";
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

  const [copied, setCopied] = useState(false);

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
      routeToGame();
    }
  }, [game?.isGameActive]);

  const handleCopy = () => {
    navigator.clipboard.writeText(game?.uniqueGameId || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col items-center justify-center min-h-screen p-4 animate-gradient">
      <div className="w-full max-w-md p-6 rounded-2xl shadow-2xl flex flex-col bg-green-900 border border-white/10">
        {/* Game Code Box */}

        <div className="flex flex-col items-center mb-8">
          <span className="uppercase text-sm tracking-widest text-green-200 mb-3">
            Game Code
          </span>
          <div className="flex items-center gap-2 bg-white/90 px-6 py-3 rounded-xl shadow-inner">
            <span className="text-2xl md:text-3xl font-mono font-bold text-green-800 tracking-widest select-all">
              #{game?.uniqueGameId || "...."}
            </span>
            <button
              onClick={handleCopy}
              className="ml-2 p-1 rounded hover:bg-green-100 transition"
              aria-label="Copy game code"
              type="button"
            >
              <Copy size={18} className="text-green-700" />
            </button>
            {copied && (
              <span className="ml-2 text-xs text-green-700 font-semibold animate-pulse">
                Copied!
              </span>
            )}
          </div>
        </div>

        {/* Host Info */}
        <div className="flex flex-col items-center mb-8">
          <span className="text-green-200 text-sm">Hosted by</span>
          <span className="text-yellow-300 text-xl font-bold capitalize drop-shadow">
            {hostName}
          </span>
        </div>
        {/* Waiting Message */}
        <div className="w-full flex flex-col items-center mb-8">
          <div className="flex items-center justify-center gap-3 bg-yellow-300/90 text-green-900 py-4 px-3 rounded-2xl text-md font-semibold shadow-xl animate-pulse">
            <Clock size={22} />
            <span>Waiting for the game to start ...</span>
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
