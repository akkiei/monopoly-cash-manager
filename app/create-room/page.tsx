"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api"; // adjust path if needed

const CreateGame: React.FC = () => {
  const [hostName, setHostName] = useState("");
  const [startingCash, setStartingCash] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const createGame = useMutation(api.functions.createGame.createGame);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const result = await createGame({
        hostName,
        startingMoney: Number(startingCash),
      });

      // update gameId in localstorage

      if (result?.player && result?.bank) {
        localStorage.setItem("uniqueGameId", result.uniqueGameId);
        router.push(
          `/room?gameId=${result.gameId}&hostName=${hostName}&startingCash=${startingCash}&playerName=${hostName}&playerId=${result.player}&bankId=${result.bank}`
        );
      }
    } catch (err) {
      console.error(err);
      setError("Failed to create game. Please try again.");
    } finally {
      setLoading(false);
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
      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
          🎲 Main Menu 🎲
        </h1>
        <p className="text-yellow-300 text-md md:text-xl">
          Enter <b>Host Name</b> & starting <b>Cash</b>
        </p>
      </div>

      {/* Form Section */}
      <div className="w-full max-w-sm p-6 bg-white rounded-lg shadow-lg border border-gray-300">
        <form onSubmit={handleSubmit} className="flex flex-col">
          {error && (
            <div className="mb-4 text-red-500 text-sm font-semibold">
              {error}
            </div>
          )}
          <div className="mb-4">
            <label
              htmlFor="hostName"
              className="block mb-2 font-bold text-gray-700"
            >
              Host Name 🏦
            </label>
            <input
              type="text"
              id="hostName"
              value={hostName}
              onChange={(e) => setHostName(e.target.value)}
              className="p-3 border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter your name"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="startingCash"
              className="block mb-2 font-bold text-gray-700"
            >
              Starting Money 💰
            </label>
            <input
              type="number"
              id="startingCash"
              value={startingCash}
              onChange={(e) => setStartingCash(e.target.value)}
              className="p-3 border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter starting cash"
              inputMode="numeric"
              min={1}
              max={2000}
            />
          </div>
          <button
            type="submit"
            className={`p-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center justify-center transition-transform transform ${
              loading ? "cursor-not-allowed opacity-70" : "hover:scale-105"
            }`}
            disabled={loading}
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

      {/* Footer Section */}
      <footer className="text-center mt-8">
        <p className="text-yellow-200 text-sm">
          Need help?{" "}
          <Link href="/help" className="underline">
            Visit Help Center
          </Link>
        </p>
      </footer>
    </div>
  );
};

export default CreateGame;
