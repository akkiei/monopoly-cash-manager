"use client";

import React, { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import AlertDialog from "@/components/game/alert";
import { Id } from "@/convex/_generated/dataModel";
import { ALL_COLORS } from "@/convex/constants/ALL_COLORS";

const JoinRoom: React.FC = () => {
  const [gameId, setGameId] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [playerColor, setPlayerColor] = useState("");
  const [availableColors, setAvailableColors] = useState(ALL_COLORS);

  const router = useRouter();
  const joinGame = useMutation(api.functions.joinGame.join); // Convex mutation
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const handleGameIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s+/g, "");
    const formattedValue = value.split("").join(" ");
    setGameId(formattedValue.toUpperCase());
  };

  const availableColorsList = useQuery(api.functions.joinGame.availableColors, {
    gameCode: gameId.replace(/\s+/g, ""),
  });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const result = await joinGame({
        name: playerName.trim(),
        color: playerColor,
        gameCode: gameId.replace(/\s+/g, ""),
      });

      router.push(
        `/waiting-room?gameId=${result.game_id}&hostName=${result.hostName}&startingCash=${result.balance}&playerName=${result.name}&playerId=${result.id}&bankId=${result.bank_id}`
      );
    } catch (error: any) {
      setIsAlertOpen(true);
      let message = "Something went wrong. Please try again.";
      if (error?.message.includes("username")) {
        message = "This name is already taken. You are too slow. Try another.";
      } else if (error?.message.includes("color")) {
        message = "This color is already taken. Pick a different one.";
      } else if (error?.message.includes("game code")) {
        message = "Invalid Game ID. Please check with your host and try again.";
      }
      setErrorMessage(message);
    }
  };

  useEffect(() => {
    setAvailableColors(availableColorsList ?? []);
  }, [availableColorsList]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
            Join the Game
          </h1>
        </div>

        <div className="w-full max-w-sm space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="gameId"
                className="block text-white text-lg font-semibold mb-2"
              >
                Game ID
              </label>
              <input
                type="text"
                id="gameId"
                value={gameId}
                onChange={handleGameIdChange}
                placeholder="# 1 2 3 4"
                maxLength={7}
                pattern="[a-zA-Z0-9 ]*"
                inputMode="text"
                className="w-full p-2 border border-gray-300 rounded-md text-center text-white bg-gray-800"
                required
              />
            </div>

            <div>
              <label
                htmlFor="playerName"
                className="block text-white text-lg font-semibold mb-2"
              >
                Player Name
              </label>
              <input
                type="text"
                placeholder="Sherlock Holmes"
                id="playerName"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-white bg-gray-800"
                required
              />
            </div>

            <div>
              <label
                htmlFor="playerColor"
                className="block text-white text-lg font-semibold mb-2"
              >
                Player Color
              </label>
              <select
                id="playerColor"
                value={playerColor}
                onChange={(e) => setPlayerColor(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md text-white bg-gray-800"
                required
              >
                <option value="">Select a color</option>
                {availableColors?.map((color, index) => (
                  <option key={index} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-4 px-6 rounded-2xl text-lg font-semibold transition-all transform active:scale-95 shadow-xl"
            >
              Join Game
            </button>
          </form>
        </div>
      </div>
      {isAlertOpen && (
        <AlertDialog
          {...{
            title: "Houston, We have a problem !!",
            description: errorMessage,
            onConfirm: () => setIsAlertOpen(false),
          }}
        />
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

export default JoinRoom;
