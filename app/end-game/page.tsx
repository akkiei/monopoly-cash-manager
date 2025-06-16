"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { deleteGame, getGameResult } from "@/api/inGame";

interface IPlayer {
  id: number;
  name: string;
  balance: number;
}

const EndGame: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gameId = searchParams.get("gameId") || "";

  const [players, setPlayers] = useState<IPlayer[]>([]);
  const getPlayersData = async (gameId: number) => {
    const players = await getGameResult(gameId);
    setPlayers(players);
  };
  const handleGoToMainPage = async () => {
    await deleteGame(parseInt(gameId));
    router.replace("/");
  };

  useEffect(() => {
    getPlayersData(parseInt(gameId));
  }, [gameId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col items-center p-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
          Game Over 🎉
        </h1>
        <p className="text-yellow-300 text-md md:text-xl ">
          Here are the final rankings of the players!
        </p>
      </div>

      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
          Player Rankings
        </h2>
        <ul className="space-y-4">
          {players?.map((player, index) => (
            <li
              key={player.id}
              className="flex justify-between items-center p-3 border-b border-gray-100 capitalize"
            >
              <span className="font-semibold text-gray-700">
                {index + 1} {player.name}
              </span>
              <span className="font-bold text-green-600">
                ${player.balance.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Button to Route to Main Page */}
      <button
        onClick={handleGoToMainPage}
        className="mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg text-lg font-semibold transition-transform transform hover:scale-105 shadow-lg"
      >
        Go to Main Page
      </button>
    </div>
  );
};

const EndGamePage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <EndGame />
    </Suspense>
  );
};

export default EndGamePage;
