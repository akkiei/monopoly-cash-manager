"use client";

import React, { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

const EndGame: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gameId = searchParams.get("gameId") as Id<"games">;

  const players = useQuery(api.functions.getGameResult.getGameResult, {
    gameId,
  });
  const deleteGame = useMutation(api.functions.game.deleteGame);

  const [secondsLeft, setSecondsLeft] = React.useState(15);

  const handleGoToMainPage = async () => {
    try {
      if (gameId) {
        await deleteGame({ gameId });
      }
      localStorage.setItem("uniqueGameId", "");
    } catch (error) {
      console.log("Error deleting game:", error);
    } finally {
      localStorage.setItem("uniqueGameId", "");

      router.replace("/");
    }
  };

  useEffect(() => {
    setTimeout(() => {
      handleGoToMainPage();
    }, 15000);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev === 1) {
          clearInterval(interval);
        }
        return Math.max(prev - 1, 0);
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col items-center p-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
          Game Over 🎉
        </h1>
        <p className="text-yellow-300 text-md md:text-xl">
          Here are the final rankings of the players!
        </p>
      </div>

      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
          Player Rankings
        </h2>
        <ul className="space-y-4">
          {players?.map((player, index) => {
            const medal =
              index === 0
                ? "🥇"
                : index === 1
                  ? "🥈"
                  : index === 2
                    ? "🥉"
                    : `#${index + 1}`;

            return (
              <li
                key={player.id}
                className="flex justify-between items-center p-3 border-b border-gray-100 capitalize"
              >
                <span className="font-semibold text-gray-700">
                  {medal} {player.name}
                </span>
                <span className="font-bold text-green-600">
                  ${player.balance.toLocaleString()}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <button
        onClick={handleGoToMainPage}
        className="mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg text-lg font-semibold transition-transform transform hover:scale-105 shadow-lg"
      >
        Go to Main Page
      </button>
      <span className="font-semibold text-gray-700 py-3">
        Redirecting in {secondsLeft} seconds...
      </span>
    </div>
  );
};

const EndGamePage = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <EndGame />
  </Suspense>
);

export default EndGamePage;
