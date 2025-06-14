// pages/create-game.tsx
"use client"; // Add this line at the top

import Link from "next/link";
import React, { useState } from "react";
import { CreateGameAPI } from "@/api"; // Adjust the import path as necessary
import { useRouter } from "next/navigation"; // Use next/navigation for client-side navigation

const CreateGame: React.FC = () => {
  const [hostName, setHostName] = useState("");
  const [startingCash, setStartingCash] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // Add loading state
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (validateForm()) {
      setLoading(true); // Set loading state to true
      try {
        console.log("Host Name:", hostName);
        console.log("Starting Cash:", startingCash);
        const { playerData, bankData } = await CreateGameAPI(
          hostName,
          Number(startingCash)
        );
        console.log("API Response:", playerData, bankData);
        if (playerData && bankData) {
          router.push(
            `/room?gameId=${playerData.game_id}&hostName=${hostName}&startingCash=${startingCash}&playerName=${hostName}&playerId=${playerData.id}&bankId=${bankData.id}`
          );
        }
      } catch (error) {
        console.error("Error creating game:", error);
        setError("Failed to create game. Please try again.");
      } finally {
        setLoading(false); // Set loading state to false
      }
    }
  };

  const validateForm = () => {
    if (!hostName || !startingCash) {
      setError("Please fill in all fields.");
      return false;
    }
    if (isNaN(Number(startingCash)) || Number(startingCash) <= 0) {
      setError("Starting cash must be a positive number.");
      return false;
    }
    setError("");
    return true;
  };

  return (
    <div className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-white text-2xl mb-4 border border-white p-2 rounded-md w-full max-w-sm text-center">
        Start a New Game
      </h1>
      <div className="w-full max-w-sm p-5 bg-white rounded-lg shadow-md border border-white">
        <form onSubmit={handleSubmit} className="flex flex-col">
          {error && <div className="mb-4 text-red-500 text-sm">{error}</div>}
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
              aria-label="Host Name"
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
              aria-label="Starting Money"
              inputMode="numeric"
            />
          </div>
          <button
            type="submit"
            className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 flex items-center justify-center"
            disabled={loading} // Disable button while loading
          >
            {loading ? (
              <>
                <div className="spinner mr-2"></div>
                Creating Game...
              </>
            ) : (
              "Create Game"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateGame;
