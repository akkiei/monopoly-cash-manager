// pages/create-game.tsx
"use client"; // Add this line at the top

import Link from "next/link";
import React, { useState } from "react";
import { CreateGameAPI } from "@/api"; // Adjust the import path as necessary

import { useRouter } from "next/navigation"; // Use next/navigation for client-side navigation
const CreateGame: React.FC = () => {
  const [hostName, setHostName] = useState("");
  const [startingCash, setStartingCash] = useState("");
  const router = useRouter();
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (validateForm()) {
      try {
        console.log("Host Name:", hostName);
        console.log("Starting Cash:", startingCash);
        const response = await CreateGameAPI(hostName, Number(startingCash));
        console.log("API Response:", response);
        if (response)
          router.push(
            "/room" +
              "?gameId=" +
              response.game_id +
              "&hostName=" +
              hostName +
              "&startingCash=" +
              startingCash +
              "&playerName=" +
              hostName +
              "&playerId=" +
              response.id
          );
      } catch (error) {
        console.error("Error creating game:", error);
      }
    }
  };

  const validateForm = () => {
    if (!hostName || !startingCash) {
      alert("Please fill in all fields.");
      return false;
    }
    if (isNaN(Number(startingCash)) || Number(startingCash) <= 0) {
      alert("Starting cash must be a positive number.");
      return false;
    }
    return true;
  };

  return (
    <div className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-white text-2xl mb-4 border border-white p-2 rounded-md w-full max-w-sm text-center">
        Create a New Game
      </h1>
      <div className="w-full max-w-sm p-5 bg-white rounded-lg shadow-md border border-white">
        <form onSubmit={handleSubmit} className="flex flex-col">
          <div className="mb-4">
            <label htmlFor="hostName" className="block mb-2 font-bold">
              Host Name 🏦
            </label>

            <input
              type="text"
              id="hostName"
              value={hostName}
              onChange={(e) => setHostName(e.target.value)}
              className="p-2 border border-gray-300 rounded-md w-full"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="startingCash" className="block mb-2 font-bold">
              Starting Money 💰
            </label>
            <input
              type="number"
              id="startingCash"
              value={startingCash}
              onChange={(e) => setStartingCash(e.target.value)}
              className="p-2 border border-gray-300 rounded-md w-full"
              required
            />
          </div>
          <Link href="/room" onClick={handleSubmit} className="w-full">
            <button
              type="submit"
              className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              Create Game
            </button>
          </Link>
        </form>
      </div>
    </div>
  );
};

export default CreateGame;
