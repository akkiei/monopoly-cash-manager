"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import React from "react";
import { Id } from "@/convex/_generated/dataModel";
import { WifiHigh, WifiOff, Ban } from "lucide-react";

interface PlayerListProps {
  gameId: string;
  bankId: string;
  onKickPlayer: (playerId: Id<"players">, playerName: string) => void;
}

const PlayerList: React.FC<PlayerListProps> = ({
  gameId,
  bankId,
  onKickPlayer,
}) => {
  const convexGameId = gameId?.toString() as Id<"games"> | undefined;

  const players = useQuery(
    api.functions.player.listActive,
    convexGameId ? { gameId: convexGameId } : "skip"
  );

  if (!gameId) {
    return (
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold mb-4 text-center">Players</h2>
        <p className="text-center text-red-500">Invalid game ID</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md bg-yellow-50 rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-4 text-center">Scorecard</h2>

      <ul>
        {players && players.length > 0 ? (
          players.map((player) => {
            console.log("player", player);

            if (player._id === bankId?.toString()) return null;
            return (
              <li
                key={player._id}
                className="flex justify-between items-center mb-2 p-2 hover:bg-gray-50 rounded"
              >
                <span
                  className={`flex items-center gap-2 ${
                    player.isActive || player.isHost
                      ? "font-medium capitalize text-black-400"
                      : "font-medium text-gray-500 capitalize"
                  }`}
                >
                  {player.name}
                  {player.isActive == false && player.isHost === false ? (
                    <WifiOff size={16} className="text-red-500" />
                  ) : (
                    <WifiHigh size={16} className="text-green-500" />
                  )}
                </span>
                {!player.isHost && player._id !== bankId?.toString() && (
                  <button onClick={() => onKickPlayer(player._id, player.name)}>
                    <Ban color="red" />
                  </button>
                )}
                <span className="font-semibold text-green-600">
                  ${player.balance.toLocaleString()}
                </span>
              </li>
            );
          })
        ) : (
          <li className="text-center text-gray-500 py-4">
            {players === undefined
              ? "Loading players..."
              : "No players in this game"}
          </li>
        )}
      </ul>

      <div className="text-xs text-gray-400 mt-4 text-center">
        Game ID: {localStorage.getItem("uniqueGameId") || gameId}
      </div>
    </div>
  );
};

export default PlayerList;
