// monopoly-cash-manager/app/join-room/page.tsx
"use client"; // Add this line at the top

import React, { useState } from "react";
import { Heart } from "lucide-react";
import Link from "next/link";

const JoinRoom: React.FC = () => {
  const [gameId, setGameId] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [playerColor, setPlayerColor] = useState("");

  const handleGameIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s+/g, ""); // Remove existing spaces
    const formattedValue = value.split("").join(" "); // Add spaces between digits
    setGameId(formattedValue);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    // Handle form submission logic here
    console.log("Game ID:", gameId.replace(/\s+/g, "")); // Remove spaces for actual submission
    console.log("Player Name:", playerName);
    console.log("Player Color:", playerColor);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
            Join a Game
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
                pattern="\d \d \d \d"
                inputMode="numeric"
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
                <option value="red">Red</option>
                <option value="blue">Blue</option>
                <option value="green">Green</option>
                <option value="yellow">Yellow</option>
                <option value="purple">Purple</option>
                <option value="orange">Orange</option>
                <option value="pink">Pink</option>
                <option value="brown">Brown</option>
                <option value="black">Black</option>
                <option value="white">White</option>
              </select>
            </div>
            <Link href="/waiting-room">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-4 px-6 rounded-2xl text-lg font-semibold transition-all transform active:scale-95 shadow-xl"
              >
                Join Game
              </button>
            </Link>
          </form>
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

export default JoinRoom;
